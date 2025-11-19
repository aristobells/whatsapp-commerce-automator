import { Injectable } from '@nestjs/common';
import { CreateBusinessDto } from './dto/create-business.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { Repository } from 'typeorm';
import { Business } from './entities/business.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class BusinessesService {

  constructor(
    @InjectRepository(Business)
    private readonly businessesRepository: Repository<Business>
  ) { }

  async findAll(): Promise<Business[]> {
    return await this.businessesRepository.find()
  }

  async findeOne(id: string): Promise<Business | null> {
    return await this.businessesRepository.findOne({
      where: { id }
    })
  }

  async findByPhoneNumber(phoneNumber: string): Promise<Business | null> {
    return await this.businessesRepository.findOne({ where: { phoneNumber } })
  }

}
