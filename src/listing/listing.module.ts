import { Module } from '@nestjs/common';
import { ListingService } from './listing.service';
import { ListingController } from './listing.controller';
import { FarmerListing } from './listing.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/product/product.entity';
import { ListingPrice } from 'src/pricing/pricing.entity';
import { User } from 'src/auth/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FarmerListing, ListingPrice, User])],
  controllers: [ListingController],
  providers: [ListingService],
})
export class ListingModule {}
