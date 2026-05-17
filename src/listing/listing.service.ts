import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FarmerListing } from "./listing.entity";
import { Repository } from "typeorm";
import { ListingPrice } from "src/pricing/pricing.entity";
import { User } from "src/auth/user.entity";

@Injectable()
export class ListingService {
  constructor(
    @InjectRepository(FarmerListing)
    private listingRepo: Repository<FarmerListing>,

     @InjectRepository(ListingPrice)
    private priceRepo: Repository<ListingPrice>,

     @InjectRepository(User)
    private userRepo: Repository<User>,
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
      startDate: new Date(data.startDate),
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

  // listing.service.ts — update findAll and findByFarmer to join user
async findAll() {
  const listings = await this.listingRepo.find({
    relations: ["prices"],
    where: { status: "ACTIVE" },
  });

  // Get all unique farmerIds
  const farmerIds = [...new Set(listings.map(l => l.farmerId))];

  // Fetch farmer locations
  const farmers = await this.userRepo.find({
    where: farmerIds.map(id => ({ id })),
    select: ["id", "name", "latitude", "longitude"],
  });

  const farmerMap = Object.fromEntries(farmers.map(f => [f.id, f]));

  const now = new Date();
  return listings.map(listing => {
    const prices = listing.prices;
    const current = prices
      .filter(p => new Date(p.startDate) <= now)
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())[0];
    const future = prices
      .filter(p => new Date(p.startDate) > now)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())[0];

    const farmer = farmerMap[listing.farmerId];

    return {
      ...listing,
      currentPrice: current?.price,
      nextPrice: future?.price,
      nextDate: future?.startDate,
      farmerName: farmer?.name,
      farmerLatitude: farmer?.latitude,
      farmerLongitude: farmer?.longitude,
    };
  });
}

async update(id: number, data: any) {
  await this.listingRepo.update(id, {
    ...(data.productName && { productName: data.productName }),
    ...(data.unit && { unit: data.unit }),
    ...(data.availableQuantity !== undefined && { availableQuantity: data.availableQuantity }),
    ...(data.status && { status: data.status }),
  });
  return this.listingRepo.findOne({ where: { id }, relations: ['prices'] });
}

async remove(id: number) {
  await this.listingRepo.delete(id);
  return { success: true };
}

  updateStock(id: number, quantity: number) {
    return this.listingRepo.update(id, {
      availableQuantity: quantity,
    });
  }
}