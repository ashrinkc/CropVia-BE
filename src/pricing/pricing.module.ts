import { Module } from '@nestjs/common';
import { PricingService } from './pricing.service';
import { PricingController } from './pricing.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingPrice } from './pricing.entity';
import { FarmerListing } from 'src/listing/listing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FarmerListing, ListingPrice])],
  controllers: [PricingController],
  providers: [PricingService],
})
export class PricingModule {}
