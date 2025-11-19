import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Twilio } from 'twilio';

@Injectable()
export class WhatsappService {
 private twilioClient: Twilio;
 private readonly logger = new Logger(WhatsappService.name);

 constructor(private readonly configService: ConfigService) {
  const accountSid = this.configService.get<string>('TWILIO_ACCOUNT_SID');
  const authToken = this.configService.get<string>('TWILIO_AUTH_TOKEN');
  if (!accountSid || !authToken) { throw new Error('Twilio credentials are missing from environment variables') }
  this.twilioClient = new Twilio(accountSid, authToken);

 }

 async sendMessage(to: string, body: string) {
  try {
   const fromNumebr = this.configService.get<string>('TWILIO_WHATSAPP_NUMBER');
   this.logger.log(`sending Whatsapp to ${to} : ${body}`);

   const message = await this.twilioClient.messages.create(
    {
     body,
     from: `whatsapp:${fromNumebr}`,
     to: `whatsapp:${to.trim()}`
    }
   );

   this.logger.log(`whatsapp message sent ${message.sid}`);
   return true

  } catch (error) {
   this.logger.log(`whatsapp message failed`, error)
   return false
  }
 }
 async sendConfirmationMessage(customerPhone: string, orderId: string, amount: number): Promise<boolean> {
  const message = `Order #${orderId} confirmed! Amount: ₦${amount}. Reply with "pay" to proceed with payment.`;
  return this.sendMessage(customerPhone, message)
 }

 async sendPaymentConfirmation(customerPhone: string, orderId: string): Promise<boolean> {
  const message = `Payment confirmed your order #${orderId} Thank you for your patronage!`;
  return this.sendMessage(customerPhone, message)

 }



}
