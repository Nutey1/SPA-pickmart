import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import CreateOrderDto from './dto/create-order.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Status } from '../auth/status.decorator';
import { StatusGuard } from '../auth/status.guard';
import type { IRequestWithUser } from '../types/types';

@ApiTags('Действия с заказами')
@Controller('order')
export class OrderController {
  constructor(private orderSerivce: OrderService) {}

  // Получить корзину
  @Get('')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard, StatusGuard)
  @Status('active')
  getAllPending(@Req() req: IRequestWithUser) {
    return this.orderSerivce.getOrderPending(req.user);
  }

  // Добавить в корзину
  @Post('/')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  addProduct(@Req() req: IRequestWithUser, @Body() dto: CreateOrderDto) {
    return this.orderSerivce.addProduct(req.user, dto);
  }

  // Удалить из корзины
  @Delete('/:id')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  deleteProduct(@Req() req: IRequestWithUser, @Param('id') id: number) {
    return this.orderSerivce.deleteProduct(req.user, id);
  }

  @Get('/payment')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  payment(@Req() req: IRequestWithUser) {
    return this.orderSerivce.payment(req.user);
  }

  // Получить историю заказов
  @Get('/history')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  getAll(@Req() req: IRequestWithUser) {
    return this.orderSerivce.getAllOrder(req.user);
  }

  // Получить данные конкретного заказа из истории
  @Get('/history/:id')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  checkOrder(@Param('id') id: number, @Req() req: IRequestWithUser) {
    return this.orderSerivce.checkOrder(req.user, id);
  }
}
