import { forwardRef, Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { AuthModule } from '../auth/auth.module';
import { FilesModule } from '../files/files.module';
import { CategoryModule } from '../category/category.module';
import { ProductCategoryModule } from '../product_category/product_category.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Product } from './product.model';
import { Category } from '../category/category.model';
import { Product_category } from '../product_category/product_category.model';
import { UserModule } from '../user/user.module';

@Module({
  providers: [ProductService],
  controllers: [ProductController],
  imports: [
    SequelizeModule.forFeature([Product, Category, Product_category]),
    AuthModule,
    FilesModule,
    CategoryModule,
    UserModule,
    forwardRef(() => ProductCategoryModule),
  ],
  exports: [ProductService, SequelizeModule],
})
export class ProductModule {}
