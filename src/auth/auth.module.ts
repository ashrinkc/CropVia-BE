import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { JwtAuthModule } from './jwt.module';

@Module({
  imports: [TypeOrmModule.forFeature([User]),
  JwtAuthModule,
],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}