import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Category } from './category.model';
import { CategoryController } from './category.controller';
import { Product } from '../product/product.model';
import { Product_category } from '../product_category/product_category.model';
// import { ProductModule } from '../product/product.module';

@Module({
  providers: [CategoryService],
  controllers: [CategoryController],
  imports: [SequelizeModule.forFeature([Category, Product, Product_category])],
  exports: [CategoryService],
})
export class CategoryModule {}
