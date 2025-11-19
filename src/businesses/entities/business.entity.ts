import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('businesses')
export class Business {

 @PrimaryGeneratedColumn('uuid')
 id: string;

 @Column()
 name: string;

 @Column({ name: 'phone_number', nullable: true })
 phoneNumber: string;

 @CreateDateColumn({ name: 'created_at' })
 createdAt: Date;
}
