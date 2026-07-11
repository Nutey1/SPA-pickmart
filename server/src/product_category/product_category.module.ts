import { forwardRef, Module } from '@nestjs/common';
import { ProductCategoryController } from './product_category.controller';
import { ProductCategoryService } from './product_category.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Product_category } from './product_category.model';
import { Product } from '../product/product.model';
import { Category } from '../category/category.model';
import { ProductModule } from '../product/product.module';
import { CategoryModule } from '../category/category.module';

@Module({
  controllers: [ProductCategoryController],
  providers: [ProductCategoryService],
  imports: [
    SequelizeModule.forFeature([Product_category, Product, Category]),
    forwardRef(() => ProductModule),
    CategoryModule,
  ],
  exports: [ProductCategoryService],
})
export class ProductCategoryModule {}
