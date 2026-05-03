// src/order/order.module.ts
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Order } from "./order.entity";
import { OrderItem } from "./order-item.entity";
import { OrderService } from "./order.service";
import { OrderController } from "./order.controller";
import { FarmerListing } from "src/listing/listing.entity";
import { User } from "src/auth/user.entity";


@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderItem, FarmerListing, User])],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}