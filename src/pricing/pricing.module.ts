import { Module } from '@nestjs/common';
import { PricingService } from './pricing.service';
import { PricingController } from './pricing.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingPrice } from './pricing.entity';
import { FarmerListing } from 'src/listing/listing.entity';
import { PricingScheduler } from './pricing.scheduler';
// import { PricingScheduler } from './pricing.scheduler';

@Module({
  imports: [TypeOrmModule.forFeature([FarmerListing, ListingPrice])],
  controllers: [PricingController],
  providers: [PricingService, PricingScheduler],
})
export class PricingModule {}
