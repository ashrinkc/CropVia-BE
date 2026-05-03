// src/order/order-item.entity.ts
import { Column, Entity, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from "typeorm";
import { Order } from "./order.entity";

import { FarmerListing } from "src/listing/listing.entity";
import { User } from "src/auth/user.entity";

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  order!: Order;

  @ManyToOne(() => FarmerListing)
  @JoinColumn({ name: 'listingId' })
  listing!: FarmerListing;

  @Column()
  listingId!: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'farmerId' })
  farmer!: User;

  @Column()
  farmerId!: number;

  // Snapshot fields — store at time of order so price/name changes don't affect history
  @Column()
  productName!: string;

  @Column('float')
  priceAtOrder!: number;

  @Column()
  quantity!: number;

  @Column()
  unit!: string;
}