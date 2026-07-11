import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { CategoryModule } from '../category/category.module';
import { ProductModule } from '../product/product.module';
import { UserModule } from '../user/user.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  providers: [AdminService],
  controllers: [AdminController],
  imports: [CategoryModule, ProductModule, UserModule, AuthModule],
})
export class AdminModule {}
