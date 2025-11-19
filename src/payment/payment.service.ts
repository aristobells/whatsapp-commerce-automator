import { Body, Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { BusinessesService } from 'src/businesses/businesses.service';
import { SystemDataSource } from 'src/database/system-data-source';
import { Order } from 'src/orders/entities/order.entity';
import { OrdersService } from 'src/orders/orders.service';
import { Repository } from 'typeorm';
import { PaymentWebhookDto } from './dto/payment-webhook.dto';
import { WhatsappService } from 'src/whatsapp/whatsapp.service';

@Injectable()
export class PaymentService implements OnModuleInit {

  private readonly logger = new Logger(PaymentService.name);
  private systemOrderRepo: Repository<Order>
  constructor(
    private readonly orderService: OrdersService,
    private readonly businesService: BusinessesService,
    private readonly whatsappService: WhatsappService
  ) { }
  onModuleInit() {
    if (!SystemDataSource.isInitialized) {
      SystemDataSource.initialize();
    }
    this.systemOrderRepo = SystemDataSource.getRepository(Order)
    // throw new Error('Method not implemented.');
  }
  async processPaymentWebhook(paymentWebhookDto: PaymentWebhookDto) {
    try {
      this.logger.log(`processing payment webhook for order: ${paymentWebhookDto.orderId}`);
      const { orderId, status, transactionId, paymentGateway } = paymentWebhookDto

      let order: any;

      try {
        order = await this.systemOrderRepo.findOne({ where: { id: orderId }, relations: ['customer', 'business'] });

        // check if customer and their phonenumber is loaded
        if (!order.customer || !order.customer.phoneNumber) {
          this.logger.error(`Order ${order.id} has no customer or phone number`);
          throw new NotFoundException('Customer phone number missing');
        }


      } catch (error) {
        this.logger.error(`order : ${orderId} not found`);
        return { success: false, message: 'Order not found' }
      }
      switch (status) {
        case 'success':
          return await this.handleSuccessfulPayment(order, transactionId, paymentGateway);

        case 'failed':
          return await this.handleFailedPayment(order, transactionId, paymentGateway);

        case 'pending':
          return await this.handlePendingPayment(order, transactionId, paymentGateway);

        default:
          this.logger.warn(`Unknown payment status: ${status}`);
          return { success: false, message: 'Unknown payment status' };
      }

    } catch (error) {
      this.logger.error('Payment webhook processing failed:', error);
      return { success: false, message: 'Internal server error' };
    }
  }

  async handleSuccessfulPayment(order: any, transactionId?: string, paymentGateway?: string): Promise<{ success: boolean; message: string }> {
    // update order status to paaid

    if (order.status === 'paid') {
      this.logger.warn(`Duplicate success webhook ignored for order ${order.id}`);
      return { success: true, message: 'already processed' };
    }

    try {

      if (!order) { throw new NotFoundException('order empty') }
      const business = await this.businesService.findeOne(order.businessId)
      if (!business) { throw new NotFoundException('business empty') }
      const updateOrder = await this.orderService.orderStatusUpdate(order.id, { status: 'paid', businessPhone: business.phoneNumber })

      // send whatsapp confirmation to customer

      const whatsappSent = await this.whatsappService.sendPaymentConfirmation(
        order.customer.phoneNumber,
        order.id
      );
      this.logger.log(`This is the customrs's number ${order.customer.phoneNumber}`) // remove later

      this.logger.log(`Payment successful for order: ${order.id}. WhatsApp sent: ${whatsappSent}`);
      return {
        success: true,
        message: `Payment processed successfully for order ${order.id}`
      };

    } catch (error) {
      this.logger.log(`This is the customrs's number ${order.customer.phoneNumber}`)
      this.logger.error('Failed to process successful payment:', error);
      return { success: false, message: 'Failed to process payment' };
    }
  }

  async handleFailedPayment(order: any, transactionId?: string, paymentGateway?: string): Promise<{ success: boolean; message: string }> {

    if (!order) { throw new NotFoundException('order empty') }
    const business = await this.businesService.findeOne(order.businessId)
    if (!business) { throw new NotFoundException('business empty') }
    // update payment status to payment failed
    await this.orderService.orderStatusUpdate(order.id, { status: 'payment failed', businessPhone: business.phoneNumber });
    this.logger.log(`Payment failed for order: ${order.id}`);

    return {
      success: true,
      message: `Payment failure recorded for order ${order.id}`
    };
  }
  async handlePendingPayment(order: any, transactionId?: string, paymentGateway?: string): Promise<{ success: boolean; message: string }> {

    this.logger.log(`Payment pending for order: ${order.id}`);

    return {
      success: true,
      message: `Payment pending for order ${order.id}`
    };

  }

  async getOrderPaymentStatus(orderId: string, businessId: string) {
    const order = await this.orderService.getOrderById(orderId, businessId);

    return {
      status: order.status,
      amount: order.amount,
      customerPhone: order.customer.phoneNumber
    }

  }
  // async handlePaymentWebhook(body: any) {
  //   this.logger.log('Payment webhook received', JSON.stringify(body));
  //   const { orderId, status } = body;
  //   const order = await this.systemOrderRepo.findOne({ where: { id: orderId } });
  //   if (!order) { throw new NotFoundException('order not found') }
  //   const business = await this.businesService.findeOne(order.businessId)
  //   if (!business) { throw new NotFoundException('business not found') }

  //   if (status === 'success') {
  //     await this.orderService.orderStatusUpdate(orderId, { status: 'paid', businessPhone: business.phoneNumber });  //stuck with how to bypass RLS to acess orders
  //     return { message: 'Payment confirmed and Order updated' }
  //   }
  //   return { message: 'Payment Failed' }
  // }
}
