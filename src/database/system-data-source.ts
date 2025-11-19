import * as dotenv from 'dotenv';
dotenv.config();


import { Business } from "src/businesses/entities/business.entity";
import { Customer } from "src/customers/entities/customer.entity";
import { Order } from "src/orders/entities/order.entity";
import { DataSource } from "typeorm";

export const SystemDataSource = new DataSource({
 type: 'postgres',
 host: process.env.DB_HOST,
 port: 5432,
 username: process.env.DB_SYS_USERNAME,
 password: process.env.DB_PASSWORD,
 database: process.env.DB_NAME,
 entities: [Order, Business, Customer],
 synchronize: true,
})