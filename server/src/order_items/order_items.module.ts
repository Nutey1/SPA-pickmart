import { Module } from '@nestjs/common';
import { OrderItemsService } from './order_items.service';
import { OrderItemsController } from './order_items.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Order_items } from './order_items.model';
import { ProductModule } from '../product/product.module';

@Module({
  providers: [OrderItemsService],
  imports: [SequelizeModule.forFeature([Order_items]), ProductModule],
  controllers: [OrderItemsController],

  exports: [OrderItemsService, SequelizeModule],
})
export class OrderItemsModule {}
