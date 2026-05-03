import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { ListingService } from "./listing.service";

@Controller('listings')
export class ListingController {
  constructor(private service: ListingService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
findAll(@Query("farmerId") farmerId?: number) {
  if (farmerId) {
    return this.service.findByFarmer(Number(farmerId));
  }

  return this.service.findAll();
}

  @Patch(':id/stock')
  updateStock(@Param('id') id: number, @Body() body: any) {
    return this.service.updateStock(id, body.quantity);
  }

    @Patch(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(Number(id));
  }
}