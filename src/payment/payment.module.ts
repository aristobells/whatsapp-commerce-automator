import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { OrdersModule } from 'src/orders/orders.module';
import { BusinessesModule } from 'src/businesses/businesses.module';
import { WhatsappModule } from 'src/whatsapp/whatsapp.module';

@Module({
  controllers: [PaymentController],
  providers: [PaymentService],
  imports: [OrdersModule, BusinessesModule, WhatsappModule]
})
export class PaymentModule { }
