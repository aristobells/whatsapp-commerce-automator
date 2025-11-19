import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) { }

  @Get()
  async findCustomerByPhoneNumber(
    @Param('businessId') businessId: string,
    @Param('phoneNumber') phoneNumber: string
  ) {
    // console.log(businessId, "__", phoneNumber)
    const response = await this.customersService.findCustomerByPhonumber(businessId, phoneNumber);
    return response
  }

}
