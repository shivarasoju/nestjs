import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Category } from '../categories/entities/category.entity';
import { Product } from './entities/product.entity';
import { RedisModule } from '../redis/redis.module';


@Module({
  imports: [TypeOrmModule.forFeature([Product, Category]), RedisModule],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
