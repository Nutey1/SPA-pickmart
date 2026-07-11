import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { UserModule } from '../user/user.module';
import { ProductModule } from '../product/product.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Reviews } from './reviews.model';
import { Product } from '../product/product.model';
import { AuthModule } from '../auth/auth.module';

@Module({
  providers: [ReviewsService],
  controllers: [ReviewsController],
  imports: [
    UserModule,
    ProductModule,
    AuthModule,
    SequelizeModule.forFeature([Reviews, Product]),
  ],
  exports: [SequelizeModule],
})
export class ReviewsModule {}
