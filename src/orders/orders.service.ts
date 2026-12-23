import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';
import { UsersService } from '../users/users.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,

    private usersService: UsersService,
  ) {}

  async createOrder(userId: number, createOrderDto: CreateOrderDto) {
    const user = await this.usersService.getUserById(userId);

    const order = this.orderRepository.create({
      totalAmount: createOrderDto.totalAmount,
      status: createOrderDto.status ?? 'pending',
      user: user,
    });

    return this.orderRepository.save(order);
  }

  async getUserOrders(userId: number) {
  const user = await this.usersService.getUserById(userId);

  return this.orderRepository.find({
    where: {
      user: {
        id: user.id,
      },
    },
  });
}

async getOrderById(orderId: number) {
  const order = await this.orderRepository
    .createQueryBuilder('order')
    .leftJoinAndSelect('order.user', 'user')
    .select([
      'order.id',
      'order.orderDate',
      'order.status',
      'order.totalAmount',
      'user.id',
      'user.name',
      'user.email',
    ])
    .where('order.id = :id', { id: orderId })
    .getOne();

  if (!order) {
    throw new NotFoundException('Order not found');
  }

  return order;
}

}