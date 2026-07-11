import { forwardRef, Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { OrderItemsModule } from '../order_items/order_items.module';
import { Order } from './order.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from '../auth/auth.module';
import { PaymentModule } from '../payment/payment.module';
import { User } from '../user/user.model';
import { ProductModule } from '../product/product.module';

@Module({
  providers: [OrderService],
  imports: [
    SequelizeModule.forFeature([Order]),
    SequelizeModule.forFeature([User]),
    OrderItemsModule,
    AuthModule,
    ProductModule,
    forwardRef(() => PaymentModule),
  ],
  controllers: [OrderController],
  exports: [OrderService, SequelizeModule],
})
export class OrderModule {}
