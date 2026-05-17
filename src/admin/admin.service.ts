// src/admin/admin.service.ts
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FarmerListing } from "src/listing/listing.entity";
import { Order } from "src/order/order.entity";
import { User } from "src/auth/user.entity";

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    @InjectRepository(FarmerListing)
    private listingRepo: Repository<FarmerListing>,
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
  ) {}

  // --- Stats ---
  async getStats() {
    const [totalUsers, totalFarmers, totalConsumers, totalListings, orders] =
      await Promise.all([
        this.userRepo.count(),
        this.userRepo.count({ where: { role: "farmer" } }),
        this.userRepo.count({ where: { role: "consumer" } }),
        this.listingRepo.count(),
        this.orderRepo.find({ relations: ["items"] }),
      ]);

    const totalRevenue = orders
      .filter(o => o.status === "CONFIRMED")
      .reduce((s, o) => s + o.totalAmount, 0);

    const pendingOrders = orders.filter(o => o.status === "PENDING").length;

    return {
      totalUsers,
      totalFarmers,
      totalConsumers,
      totalListings,
      totalOrders: orders.length,
      totalRevenue,
      pendingOrders,
      recentOrders: orders
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5),
    };
  }

  // --- Users ---
  findAllUsers() {
     return this.userRepo.find({
    where: [
      { role: 'farmer' },
      { role: 'consumer' },
    ],
    order: { id: "DESC" },
  });
  }

  async updateUserStatus(id: number, status: "ACTIVE" | "INACTIVE") {
     await this.userRepo.update(id, { status } as any);

  // If deactivating, hide all their listings too
  if (status === "INACTIVE") {
    await this.listingRepo.update({ farmerId: id }, { status: "INACTIVE" });
  } else {
    // If reactivating, restore their listings
    await this.listingRepo.update({ farmerId: id }, { status: "ACTIVE" });
  }

  return this.userRepo.findOne({ where: { id } });
  }

  async deleteUser(id: number) {
    await this.listingRepo.delete({ farmerId: id });
    await this.userRepo.delete(id);
    return { success: true };
  }

  // --- Listings ---
  async findAllListings() {
    const listings = await this.listingRepo.find({
      relations: ["prices"],
      order: { createdAt: "DESC" },
    });

    const now = new Date();
    return listings.map(listing => {
      const current = listing.prices
        .filter(p => new Date(p.startDate) <= now)
        .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())[0];
      return { ...listing, currentPrice: current?.price };
    });
  }

  async updateListingStatus(id: number, status: string) {
    await this.listingRepo.update(id, { status });
    return this.listingRepo.findOne({ where: { id } });
  }

  // --- Orders ---
  findAllOrders() {
    return this.orderRepo.find({
      relations: ["items", "consumer"],
      order: { createdAt: "DESC" },
    });
  }
}