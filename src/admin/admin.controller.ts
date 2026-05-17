// src/admin/admin.controller.ts
import { Body, Controller, Delete, Get, Param, Patch } from "@nestjs/common";
import { AdminService } from "./admin.service";

// Add UseGuards(JwtAuthGuard, AdminGuard) once JWT is set up
@Controller("admin")
export class AdminController {
  constructor(private readonly service: AdminService) {}

  @Get("stats")
  getStats() {
    return this.service.getStats();
  }

  @Get("users")
  getUsers() {
    return this.service.findAllUsers();
  }

  @Patch("users/:id/status")
  updateUserStatus(@Param("id") id: string, @Body("status") status: "ACTIVE" | "INACTIVE") {
    return this.service.updateUserStatus(Number(id), status);
  }

  @Delete("users/:id")
  deleteUser(@Param("id") id: string) {
    return this.service.deleteUser(Number(id));
  }

  @Get("listings")
  getListings() {
    return this.service.findAllListings();
  }

  @Patch("listings/:id/status")
  updateListingStatus(@Param("id") id: string, @Body("status") status: string) {
    return this.service.updateListingStatus(Number(id), status);
  }

  @Get("orders")
  getOrders() {
    return this.service.findAllOrders();
  }
}