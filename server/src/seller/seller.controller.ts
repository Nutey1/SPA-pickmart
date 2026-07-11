import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SellerService } from './seller.service';
import CreateProductDto from './dto/create-product.dto';
import UpdateStatusDto from './dto/update-status-order.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from '../auth/roles-auth.decorator';
import { RoleGuard } from '../auth/role.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { IRequestWithUser } from '../types/types';

@Controller('seller')
export class SellerController {
  constructor(private sellerService: SellerService) {}

  // Получить все продукты продавца
  @Get('/product')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  getMyProducts(@Req() req: IRequestWithUser) {
    return this.sellerService.getMyProducts(req.user);
  }

  // Получить все данные конкретного продукта продавца
  @Get('/product/:product_id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  getMyProduct(@Req() req: IRequestWithUser, @Param('product_id') id: number) {
    return this.sellerService.getMyProduct(req.user, id);
  }

  // Создать продукт
  @Post('/product')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  createProduct(@Req() req: IRequestWithUser, @Body() dto: CreateProductDto) {
    return this.sellerService.createProduct(req.user, dto);
  }

  // Изменить данные конкретного продукта продавца
  @Put('/product/:product_id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  updateMyProduct(
    @Req() req: IRequestWithUser,
    @Param('product_id') id: number,
    @Body() dto: CreateProductDto,
  ) {
    return this.sellerService.updateMyProduct(req.user, id, dto);
  }

  // Заморозить продукт конкретного продавца(не удалять состояние freeze)
  @Delete('/product/:product_id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  frezeMyProduct(
    @Req() req: IRequestWithUser,
    @Param('product_id') id: number,
  ) {
    return this.sellerService.frezeMyProduct(req.user, id);
  }

  // Получить все пришедшие заказы
  @Get('/order')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  getOrders(@Req() req: IRequestWithUser) {
    return this.sellerService.getOrders(req.user);
  }

  // Получить данные конкретного заказа
  // @Get('/order/:order_id')
  // @ApiBearerAuth('JWT-auth')
  // @Roles('SELLER')
  // @UseGuards(RoleGuard)
  // @UseGuards(JwtAuthGuard)
  // getOrder(@Req() req, @Param('order_id') id: number){
  //     return this.sellerService.getOrder(req.user, id)
  // }

  // Изменить статус закзаа
  @Post('/order/:order_id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  updateStatusOrder(
    @Req() req: IRequestWithUser,
    @Param('order_id') id: number,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.sellerService.updateStatusItemOrder(req.user, id, dto);
  }
}
