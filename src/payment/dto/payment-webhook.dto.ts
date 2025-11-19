import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';

export class PaymentWebhookDto {
 @IsString()
 orderId: string;

 @IsEnum(['success', 'failed', 'pending'])
 status: string;

 @IsOptional()
 @IsObject()
 metadata?: any;

 @IsOptional()
 @IsString()
 transactionId?: string;

 @IsOptional()
 @IsString()
 paymentGateway?: string; // 'paystack', 'flutterwave', etc.
}