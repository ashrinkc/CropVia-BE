import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { seedAdmin } from './seed/admin.seed';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });
  const dataSource = app.get(DataSource);
await seedAdmin(dataSource);
  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
