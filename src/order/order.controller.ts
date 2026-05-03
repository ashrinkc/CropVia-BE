// src/order/order.controller.ts
import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { OrderService } from "./order.service";
import { CreateOrderDto, UpdateOrderStatusDto } from "./dto/create-order.dto";

@Controller('orders')
export class OrderController {
  constructor(private readonly service: OrderService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(
    @Query('consumerId') consumerId?: string,
    @Query('farmerId') farmerId?: string,
  ) {
    if (consumerId) return this.service.findByConsumer(Number(consumerId));
    if (farmerId) return this.service.findByFarmer(Number(farmerId));
    return [];
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.service.updateStatus(Number(id), dto);
  }
}