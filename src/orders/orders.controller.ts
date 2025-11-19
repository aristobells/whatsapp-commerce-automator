import { Controller, Get, Post, Body, Patch, Param, Delete, Query, BadRequestException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order } from './entities/order.entity';


@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) { }

  @Post()
  async createOrder(@Body() createOrderDto: CreateOrderDto) {

    return await this.ordersService.createOrder(createOrderDto)
  }

  // @Get()
  // async getATest(
  //   @Query('orderId') orderId: string,
  //   @Query('businessId') businessId: string) {

  //   if (!orderId || businessId) { throw new BadRequestException('mising orderId or businessId') }
  //   console.log(orderId, businessId)
  //   return await this.ordersService.getOrderById(orderId, businessId)

  // }

  @Get('business/:businessPhone')
  async getBusinessOrders(@Param('businessPhone') businessPhone: string) {
    return await this.ordersService.getBusinessOrder(businessPhone);
  }

  @Patch(':id')
  async updateOrderStatus(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto): Promise<Order> {
    return await this.ordersService.orderStatusUpdate(id, updateOrderDto);
  }


}
