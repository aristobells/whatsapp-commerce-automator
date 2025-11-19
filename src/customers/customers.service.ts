import { Injectable, NotFoundException, RequestTimeoutException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CustomersService {

  constructor(

    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>
  ) { }

  async createCustomer(createCustomerDto: CreateCustomerDto) {
    try {

      const customer = this.customerRepository.create(createCustomerDto);
      return this.customerRepository.save(customer);

    } catch (error) {
      throw new RequestTimeoutException('Error creating customer', {
        cause: new Error(error),
        description: 'customer not created'
      })
    }
  }

  async findCustomerByPhonumber(businessId: string, phoneNumber: string) {

    const customer = await this.customerRepository.findOne({
      where: { businessId, phoneNumber }
    })
    // if (!customer) { throw new NotFoundException('Customer not found') }
    return customer

  }

}
