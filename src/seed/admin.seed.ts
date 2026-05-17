// src/seed/admin.seed.ts
import { DataSource } from "typeorm";

import * as bcrypt from "bcrypt";
import { User } from "src/auth/user.entity";

export async function seedAdmin(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(User);

  const existing = await userRepo.findOne({ where: { email: "admin@cropvia.com" } });
  if (existing) {
    console.log("Admin already exists, skipping seed.");
    return;
  }

  const hashedPassword = await bcrypt.hash("admin123", 10);

  await userRepo.save({
    name: "Admin",
    email: "admin@cropvia.com",
    password: hashedPassword,
    role: "admin",
    status: "ACTIVE",
  });

  console.log("Admin user seeded successfully.");
}