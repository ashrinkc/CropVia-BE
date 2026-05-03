import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ListingPrice } from "./pricing.entity";

@Injectable()
export class PricingService {
  constructor(
    @InjectRepository(ListingPrice)
    private pricingRepo: Repository<ListingPrice>,
  ) {}

  addFuturePrice(listingId: number, data: any) {
    return this.pricingRepo.save({
      listing: { id: listingId },
      price: data.price,
      startDate: data.startDate,
    });
  }

  findAll(listingId: number) {
    return this.pricingRepo.find({
      where: { listing: { id: listingId } },
    });
  }

  async remove(id: number) {
  await this.pricingRepo.delete(id);
  return { success: true };
}
}