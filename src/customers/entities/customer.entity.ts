import { Business } from "src/businesses/entities/business.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('customers')
export class Customer {

 @PrimaryGeneratedColumn('uuid')
 id: string;

 @ManyToOne(() => Business)
 @JoinColumn({ name: 'business_id' })
 business: Business;

 @Column({ name: 'business_id' })
 businessId: string;

 @Column({ name: 'phone_number' })
 phoneNumber: string;

 @Column({ nullable: true })
 name: string;

 @CreateDateColumn({ name: 'created_at' })
 createdAT: Date
}
