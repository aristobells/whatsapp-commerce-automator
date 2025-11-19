import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateOrderDto {

 @IsString()
 @IsNotEmpty()
 businessPhone: string;

 @IsString()
 @IsNotEmpty()
 customerPhone: string;

 @IsNotEmpty()
 @IsString()
 productName: string;

 @IsOptional()
 @IsNumber()
 quantity?: number = 1;

 @IsNotEmpty()
 @IsNumber()
 amount: number;

 @IsString()
 @IsOptional()
 @IsIn(['pending', 'paid', 'delivered', 'cancelled'])
 status: string = 'pending';

}
