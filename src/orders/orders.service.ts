import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { BusinessesService } from 'src/businesses/businesses.service';
import { RlsContextService } from 'src/shared/rls-context.service';
import { CustomersService } from 'src/customers/customers.service';
import { WhatsappService } from 'src/whatsapp/whatsapp.service';

@Injectable()
export class OrdersService {

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly businessService: BusinessesService,
    private readonly rlsContexService: RlsContextService,
    private readonly customerService: CustomersService,
    private readonly whatsappService: WhatsappService
  ) { }

  async createOrder(createOrderDto: CreateOrderDto) {


    const business = await this.businessService.findByPhoneNumber(createOrderDto.businessPhone);
    if (!business) {
      throw new NotFoundException('Business Not Found')
    }

    await this.rlsContexService.setBusinessContext(business.id);
    let customer = await this.customerService.findCustomerByPhonumber(
      business.id,
      createOrderDto.customerPhone);

    console.log(business.id)

    if (!customer) {
      customer = await this.customerService.createCustomer({
        businessId: business.id,
        phoneNumber: createOrderDto.customerPhone,
        name: `Customer- ${createOrderDto.customerPhone}`

      })

    }

    // create Order
    const orders = this.orderRepository.create({
      businessId: business.id,
      customerId: customer.id,
      productName: createOrderDto.productName,
      quantity: createOrderDto.quantity || 1,
      amount: createOrderDto.amount,
      status: createOrderDto.status

    })
    const saveOrders = await this.orderRepository.save(orders)

    // whatsapp confirmation
    await this.whatsappService.sendConfirmationMessage(
      createOrderDto.customerPhone,
      saveOrders.id,
      saveOrders.amount
    );
    const bphone = createOrderDto.businessPhone
    await this.rlsContexService.clearBusinessContext()
    return { ...saveOrders, bphone }
  }

  async getBusinessOrder(businessPhone: string) {

    const business = await this.businessService.findByPhoneNumber(businessPhone);

    if (!business) { throw new NotFoundException('business not found tek ') }
    await this.rlsContexService.setBusinessContext(business.id);

    const orders = this.orderRepository.find({
      relations: ['customer'],
      order: { createdAt: 'DESC' }
    });
    await this.rlsContexService.clearBusinessContext();
    return orders

  }

  // Status Update
  async orderStatusUpdate(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const business = await this.businessService.findByPhoneNumber(updateOrderDto.businessPhone);
    if (!business) { throw new NotFoundException('business not found') }
    await this.rlsContexService.setBusinessContext(business.id);
    const order = await this.orderRepository.findOne({
      where: { id: id },
      relations: ['customer']
    });

    if (!order) { throw new NotFoundException } ('order not found');
    order.status = updateOrderDto.status;
    const updatedOrder = await this.orderRepository.save(order);
    if (updateOrderDto.status === 'paid' && order.customer?.phoneNumber) {
      await this.whatsappService.sendPaymentConfirmation(
        order.customer.phoneNumber,
        id
      );
    }
    await this.rlsContexService.clearBusinessContext();
    return updatedOrder;
  }

  async getOrderById(orderId: string, businessId: string): Promise<Order> {
    await this.rlsContexService.setBusinessContext(businessId);
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['customer', 'business'] // Load related entities
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }
    await this.rlsContexService.clearBusinessContext();
    return order;
  }

}
