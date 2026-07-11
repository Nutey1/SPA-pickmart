import { Module } from '@nestjs/common';
import { SellerController } from './seller.controller';
import { SellerService } from './seller.service';
import { UserModule } from '../user/user.module';
import { ProductModule } from '../product/product.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Product } from '../product/product.model';
import { Order } from '../order/order.model';
import { AuthModule } from '../auth/auth.module';
import { OrderModule } from '../order/order.module';
import { Order_items } from '../order_items/order_items.model';
@Module({
  providers: [SellerService],
  controllers: [SellerController],
  imports: [
    SequelizeModule.forFeature([Order, Product, Order_items]),
    UserModule,
    ProductModule,
    AuthModule,
    OrderModule,
  ],
})
export class SellerModule {}
