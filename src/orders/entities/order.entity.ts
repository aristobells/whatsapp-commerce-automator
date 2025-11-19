import { Business } from 'src/businesses/entities/business.entity';
import { Customer } from 'src/customers/entities/customer.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, UpdateDateColumn } from 'typeorm';


@Entity('orders')
export class Order {
 @PrimaryGeneratedColumn('uuid')
 id: string;

 @ManyToOne(() => Business)
 @JoinColumn({ name: 'business_id' })
 business: Business;

 @Column({ name: 'business_id' })
 businessId: string;

 @ManyToOne(() => Customer)
 @JoinColumn({ name: 'customer_id' })
 customer: Customer;

 @Column({ name: 'customer_id' })
 customerId: string;

 @Column({ name: 'product_name' })
 productName: string;

 @Column({ default: 1 })
 quantity: number;

 @Column('decimal', { precision: 10, scale: 2 })
 amount: number;

 @Column({ default: 'pending' })
 status: string; // pending, paid, delivered, cancelled

 @CreateDateColumn({ name: 'created_at' })
 createdAt: Date;

 @UpdateDateColumn({ name: 'updated_at' })
 updatedAt: Date;
}