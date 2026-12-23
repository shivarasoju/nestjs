import { Controller, Post, Body, Param, ParseIntPipe,Get } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':userId')
  createOrder(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() createOrderDto: CreateOrderDto,
  ) {
    return this.ordersService.createOrder(userId, createOrderDto);
  }

  @Get('user/:userId')
  getUserOrders(
  @Param('userId', ParseIntPipe) userId: number,
) {
  return this.ordersService.getUserOrders(userId);
}

@Get(':id')
getOrderById(
  @Param('id', ParseIntPipe) id: number,
) {
  return this.ordersService.getOrderById(id);
}
}