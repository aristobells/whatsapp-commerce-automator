import { Body, Controller, Get, Injectable, Logger, OnModuleInit, Post, Query } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentWebhookDto } from './dto/payment-webhook.dto';



@Controller('payment')
@Injectable()
export class PaymentController {

  constructor(private readonly paymentService: PaymentService) { }

  @Post('webhook')
  async handlePaymentWebHook(@Body() paymentWebhookDto: PaymentWebhookDto) {

    const result = await this.paymentService.processPaymentWebhook(paymentWebhookDto);

    return {
      ...result,
      timestamp: new Date().toISOString()
    }
  }

  @Get('status')
  async getPaymentStatus(
    @Query('orderId') orderId: string,
    @Query('businessId') businessId: string
  ) {
    return this.paymentService.getOrderPaymentStatus(orderId, businessId);
  }

  @Post('simulate-success')
  async simulateSuccessfulPayment(@Body() body: { orderId: string }) {
    const simulationDto: PaymentWebhookDto = {
      orderId: body.orderId,
      status: 'success',
      transactionId: 'sim_txn_' + Date.now(),
      paymentGateway: 'paystack_sandbox'
    };

    return this.paymentService.processPaymentWebhook(simulationDto);
  }

  // failed payment simulation
  @Post('simulate-failure')
  async simulateFailedPayment(@Body() body: { orderId: string }) {
    const simulationDto: PaymentWebhookDto = {
      orderId: body.orderId,
      status: 'failed',
      paymentGateway: 'paystack_sandbox'
    };

    return this.paymentService.processPaymentWebhook(simulationDto);
  }


}
