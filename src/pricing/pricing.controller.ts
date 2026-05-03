import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { PricingService } from "./pricing.service";

@Controller('pricing')
export class PricingController {
  constructor(private service: PricingService) {}

  @Post(':listingId')
  add(@Param('listingId') id: number, @Body() body: any) {
    return this.service.addFuturePrice(id, body);
  }

  @Get(':listingId')
  get(@Param('listingId') id: number) {
    return this.service.findAll(id);
  }

    @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(Number(id));
  }
}