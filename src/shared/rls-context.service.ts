import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class RlsContextService {
 constructor(private dataSource: DataSource) { }

 // This sets the current business context for RLS
 async setBusinessContext(businessId: string): Promise<void> {
  await this.dataSource.query(`SET app.current_business_id = '${businessId}'`);
  console.log('RLS applied successfully')
 }

 // This clears the business context
 async clearBusinessContext(): Promise<void> {
  await this.dataSource.query('RESET app.current_business_id');
 }
}