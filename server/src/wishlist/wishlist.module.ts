import { Module } from '@nestjs/common';
import { WishlistController } from './wishlist.controller';
import { WishlistService } from './wishlist.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Wishlist } from './wishlist.model';
import { User } from '../user/user.model';
import { Product } from '../product/product.model';
import { AuthModule } from '../auth/auth.module';
import { UserModule } from '../user/user.module';

@Module({
  controllers: [WishlistController],
  providers: [WishlistService],
  imports: [
    SequelizeModule.forFeature([Wishlist, User, Product]),
    AuthModule,
    UserModule,
  ],
})
export class WishlistModule {}
