import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { RedisService } from '../redis/redis.service';
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,

    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,

    private readonly redisService: RedisService,
  ) { }


  async create(createProductDto: CreateProductDto) {
    const categories = await this.categoryRepository.findBy({
      id: In(createProductDto.categoryIds),
    });

    if (categories.length !== createProductDto.categoryIds.length) {
      throw new NotFoundException('One or more categories not found');
    }

    const product = this.productRepository.create({
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      stock: createProductDto.stock ?? 0,
      categories,
    });

    const savedProduct = await this.productRepository.save(product);

    // Invalidate cached product pages
    await this.redisService.deleteByPattern('products:page:*');

    return savedProduct;
  }



  async findAll(page = 1, limit = 20) {
    const start = performance.now();

    // 1. Create a unique cache key
    const cacheKey = `products:page:${page}:limit:${limit}`;
    // 2. Check Redis
    const cachedData = await this.redisService.get(cacheKey);

    if (cachedData) {
      console.log('CACHE HIT');

      const end = performance.now();
      console.log(`Redis response time: ${(end - start).toFixed(2)} ms`);

      return JSON.parse(cachedData);
    }

    console.log('CACHE MISS');

    // 3. Fetch data from PostgreSQL
    const [products, total] = await this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.categories', 'category')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const result = {
      products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };

    // 4. Store the result in Redis for 60 seconds
    await this.redisService.set(
      cacheKey,
      JSON.stringify(result),
      60,
    );

    const end = performance.now();
    console.log(`PostgreSQL response time: ${(end - start).toFixed(2)} ms`);

    return result;
  }
}