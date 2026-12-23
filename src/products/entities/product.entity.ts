import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinTable,
  ManyToMany,
} from 'typeorm';

import { Category } from '../../categories/entities/category.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  price: number;

  @Column({ default: 0 })
  stock: number;

  @ManyToMany(() => Category, (category) => category.products)
@JoinTable({
  name: 'product_categories',
  joinColumn: {
    name: 'product_id',
    referencedColumnName: 'id',
  },
  inverseJoinColumn: {
    name: 'category_id',
    referencedColumnName: 'id',
  },
})
categories: Category[];
}