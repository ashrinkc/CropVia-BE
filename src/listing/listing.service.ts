import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FarmerListing } from "./listing.entity";
import { Repository } from "typeorm";
import { ListingPrice } from "src/pricing/pricing.entity";

@Injectable()
export class ListingService {
  constructor(
    @InjectRepository(FarmerListing)
    private listingRepo: Repository<FarmerListing>,

     @InjectRepository(ListingPrice)
    private priceRepo: Repository<ListingPrice>,
  ) {}

  async create(data: any) {
    // 1. CREATE LISTING
    const listing = this.listingRepo.create({
      farmerId: data.farmerId,
      productName: data.productName,
      unit: data.unit,
      availableQuantity: data.quantity,
    });

    const savedListing = await this.listingRepo.save(listing);

    // 2. CREATE PRICE (SEPARATE TABLE)
    await this.priceRepo.save({
      listing: savedListing,
      price: data.price,
      startDate: data.startDate,
    });

    return savedListing;
  }

  async findByFarmer(farmerId: number) {
  const listings = await this.listingRepo.find({
    where: { farmerId },
    relations: ["prices"],
  });

  const now = new Date();

  return listings.map(listing => {
    const prices = listing.prices;

    const current = prices.find(p =>
      new Date(p.startDate) <= now
    );

    const future = prices.find(p =>
      new Date(p.startDate) > now
    );

    return {
      ...listing,
      currentPrice: current?.price,
      nextPrice: future?.price,
      nextDate: future?.startDate,
    };
  });
}

  findAll() {
    return this.listingRepo.find();
  }

  updateStock(id: number, quantity: number) {
    return this.listingRepo.update(id, {
      availableQuantity: quantity,
    });
  }
}