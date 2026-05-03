// src/order/order.service.ts
import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "./order.entity";
import { FarmerListing } from "src/listing/listing.entity";
import { CreateOrderDto, UpdateOrderStatusDto } from "./dto/create-order.dto";

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
    @InjectRepository(FarmerListing)
    private listingRepo: Repository<FarmerListing>,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    // Validate stock for all items first
    for (const item of dto.items) {
      const listing = await this.listingRepo.findOne({ where: { id: item.listingId } });
      if (!listing) throw new NotFoundException(`Listing ${item.listingId} not found`);
      if (listing.availableQuantity < item.quantity) {
        throw new BadRequestException(`Insufficient stock for ${item.productName}`);
      }
    }

    // Deduct stock
    for (const item of dto.items) {
      await this.listingRepo.decrement({ id: item.listingId }, 'availableQuantity', item.quantity);
    }

    const total = dto.items.reduce((sum, i) => sum + i.priceAtOrder * i.quantity, 0);

    const order = this.orderRepo.create({
      consumerId: dto.consumerId,
      totalAmount: parseFloat(total.toFixed(2)),
      items: dto.items,
    });

    return this.orderRepo.save(order);
  }

  // Consumer sees all their orders with full items
  findByConsumer(consumerId: number) {
    return this.orderRepo.find({
      where: { consumerId },
      relations: ['items', 'items.listing', 'consumer'],
      order: { createdAt: 'DESC' },
    });
  }

  // Farmer sees only orders that contain their listings, with only their items
  async findByFarmer(farmerId: number) {
    const orders = await this.orderRepo
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.consumer', 'consumer')
      .innerJoinAndSelect('order.items', 'item', 'item.farmerId = :farmerId', { farmerId })
      .orderBy('order.createdAt', 'DESC')
      .getMany();

    return orders.map(order => ({
      ...order,
      totalAmount: parseFloat(
        order.items.reduce((sum, i) => sum + i.priceAtOrder * i.quantity, 0).toFixed(2)
      ),
    }));
  }

  findOne(id: number) {
    return this.orderRepo.findOne({
      where: { id },
      relations: ['items', 'consumer'],
    });
  }

  async updateStatus(id: number, dto: UpdateOrderStatusDto) {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    await this.orderRepo.update(id, { status: dto.status });
    return this.findOne(id);
  }
}