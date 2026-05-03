// src/order/order.entity.ts
import { User } from "src/auth/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { OrderItem } from "./order-item.entity";


@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'consumerId' })
  consumer!: User;

  @Column()
  consumerId!: number;

  @Column('float')
  totalAmount!: number;

  @Column({ default: 'PENDING' })
  status!: string;

  @OneToMany(() => OrderItem, (item:any) => item.order, { cascade: true, eager: true })
  items!: OrderItem[];

  @CreateDateColumn()
  createdAt!: Date;
}