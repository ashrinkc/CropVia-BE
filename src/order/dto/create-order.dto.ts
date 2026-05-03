// src/order/dto/create-order.dto.ts
export class CreateOrderItemDto {
  listingId!: number;
  farmerId!: number;
  productName!: string;
  priceAtOrder!: number;
  quantity!: number;
  unit!: string;
}

export class CreateOrderDto {
  consumerId!: number;
  items!: CreateOrderItemDto[];
}

export class UpdateOrderStatusDto {
  status!: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
}