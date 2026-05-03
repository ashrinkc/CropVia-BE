// src/pricing/pricing.scheduler.ts
import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { InjectRepository } from "@nestjs/typeorm";
import { LessThan, Repository } from "typeorm";
import { ListingPrice } from "./pricing.entity";

@Injectable()
export class PricingScheduler {
  private readonly logger = new Logger(PricingScheduler.name);

  constructor(
    @InjectRepository(ListingPrice)
    private pricingRepo: Repository<ListingPrice>,
  ) {}

  // Runs every day at midnight — removes prices that are now old
  // (keeps only the most recent past price per listing as the "current" price)
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async cleanOldPrices() {
    const now = new Date();

    // For each listing, find all past prices sorted descending
    // Keep the latest one (that's the current price), delete the rest
    const allPastPrices = await this.pricingRepo.find({
      where: { startDate: LessThan(now) },
      relations: ['listing'],
      order: { startDate: 'DESC' },
    });

    // Group by listingId
    const byListing = allPastPrices.reduce<Record<number, ListingPrice[]>>((acc, p) => {
      const lid = p.listing.id;
      if (!acc[lid]) acc[lid] = [];
      acc[lid].push(p);
      return acc;
    }, {});

    // Delete all but the first (most recent) per listing
    const toDelete: number[] = [];
    for (const prices of Object.values(byListing)) {
      prices.slice(1).forEach((p) => toDelete.push(p.id));
    }

    if (toDelete.length > 0) {
      await this.pricingRepo.delete(toDelete);
      this.logger.log(`Cleaned ${toDelete.length} stale prices`);
    }
  }
}