import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FarmerListing } from 'src/listing/listing.entity';
import { Order } from 'src/order/order.entity';
import { User } from 'src/auth/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, FarmerListing, Order])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
