import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { BusinessesModule } from 'src/businesses/businesses.module';
import { CustomersModule } from 'src/customers/customers.module';
import { RlsContextService } from 'src/shared/rls-context.service';
import { WhatsappModule } from 'src/whatsapp/whatsapp.module';

@Module({

  imports: [TypeOrmModule.forFeature([Order]),
    BusinessesModule, CustomersModule, WhatsappModule
  ],
  controllers: [OrdersController],
  providers: [OrdersService, RlsContextService],
  exports: [OrdersService]
})
export class OrdersModule { }
