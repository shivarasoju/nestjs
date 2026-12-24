
import 'reflect-metadata';
import * as dotenv from 'dotenv';
import { DataSource } from 'typeorm';

import { Product } from '../products/entities/product.entity';
import { Category } from '../categories/entities/category.entity';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [Product, Category],
  synchronize: false,
});

async function seed() {
  try {
    await AppDataSource.initialize();

    console.log('Database connected successfully');

//     // Seeding logic will go here


// const categoryRepository = AppDataSource.getRepository(Category);

// const categories = Array.from({ length: 500 }, (_, index) => ({
//   name: `Category ${index + 1}`,
// }));

// await categoryRepository
//   .createQueryBuilder()
//   .insert()
//   .into(Category)
//   .values(categories)
//   .orIgnore()
//   .execute();

// console.log('500 categories inserted successfully');




// const productRepository = AppDataSource.getRepository(Product);

// const BATCH_SIZE = 1000;
// const TOTAL_PRODUCTS = 50000;

// for (let i = 0; i < TOTAL_PRODUCTS; i += BATCH_SIZE) {
//   const products = Array.from(
//     { length: Math.min(BATCH_SIZE, TOTAL_PRODUCTS - i) },
//     (_, index) => {
//       const productNumber = i + index + 1;

//       return {
//         name: `Product ${productNumber}`,
//         description: `This is the description for product ${productNumber}`,
//         price: Number((Math.random() * 5000 + 100).toFixed(2)),
//         stock: Math.floor(Math.random() * 500),
//       };
//     },
//   );

//   await productRepository
//     .createQueryBuilder()
//     .insert()
//     .into(Product)
//     .values(products)
//     .execute();

//   console.log(`${Math.min(i + BATCH_SIZE, TOTAL_PRODUCTS)} products processed`);


  
// }


const categories = await AppDataSource
  .getRepository(Category)
  .find({
    select: { id: true },
  });

const products = await AppDataSource
  .getRepository(Product)
  .find({
    select: { id: true },
  });

const relations: {
  product_id: number;
  category_id: number;
}[] = [];

for (const product of products) {
  const shuffledCategories = [...categories].sort(
    () => Math.random() - 0.5,
  );

  const categoryCount = Math.floor(Math.random() * 5) + 1;

  for (let i = 0; i < categoryCount; i++) {
    relations.push({
      product_id: product.id,
      category_id: shuffledCategories[i].id,
    });
  }
}

const BATCH_SIZE = 1000;

for (let i = 0; i < relations.length; i += BATCH_SIZE) {
  await AppDataSource
    .createQueryBuilder()
    .insert()
    .into('product_categories')
    .values(relations.slice(i, i + BATCH_SIZE))
    .execute();
}

console.log(`${relations.length} product-category relationships inserted`);




  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

seed().catch((error) => {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
});