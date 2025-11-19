import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateCustomerDto {

 @IsNotEmpty()
 @IsUUID()
 businessId: string;

 @IsString()
 @IsNotEmpty()
 phoneNumber: string;

 @IsString()
 @IsOptional()
 name?: string;
}
