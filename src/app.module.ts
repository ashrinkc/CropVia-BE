import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ListingModule } from './listing/listing.module';
import { ProductModule } from './product/product.module';
import { PricingModule } from './pricing/pricing.module';
import { OrderModule } from './order/order.module';
import { ScheduleModule } from '@nestjs/schedule';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '16112001',
      database: 'cropvia',
      autoLoadEntities: true,
      synchronize: true, // dev only
    }),
    AuthModule,
    ListingModule,
    ProductModule,
    PricingModule,
    OrderModule,
    AdminModule,
  ],
})
export class AppModule {}