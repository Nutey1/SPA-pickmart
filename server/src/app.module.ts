import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { User } from './user/user.model';
import Auth from './auth/auth.model';
import { AuthModule } from './auth/auth.module';
import { Product } from './product/product.model';
import { Category } from './category/category.model';
import { Order } from './order/order.model';
import { Order_items } from './order_items/order_items.model';
import { Product_category } from './product_category/product_category.model';
import { FilesModule } from './files/files.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'path';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { OrderModule } from './order/order.module';
import { OrderItemsModule } from './order_items/order_items.module';
import { ProductCategoryModule } from './product_category/product_category.module';
import { MailerModule } from './mailer/mailer.module';
import Mailer from './mailer/mailer.model';
import { CacheModule } from '@nestjs/cache-manager';
import { PaymentModule } from './payment/payment.module';
import { AdminModule } from './admin/admin.module';
import { WishlistModule } from './wishlist/wishlist.module';
import { Wishlist } from './wishlist/wishlist.model';
import { SellerService } from './seller/seller.service';
import { SellerModule } from './seller/seller.module';
import { ReviewsService } from './reviews/reviews.service';
import { ReviewsController } from './reviews/reviews.controller';
import { ReviewsModule } from './reviews/reviews.module';
import { Reviews } from './reviews/reviews.model';
import { MessageModule } from './message/message.module';
import { Chat } from './message/chat.model';
import { Message } from './message/message.model';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  controllers: [ReviewsController],
  providers: [SellerService, ReviewsService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [
        '.production.env',
        '.development.env',
      ],
    }),
    CacheModule.register({
      isGlobal: true,
      ttl: 1000 * 30,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
        },
      ],
    }),
    // CacheModule.registerAsync({
    //     isGlobal: true,
    //     useFactory: async () => {
    //         const store = await redisStore({
    //             ttl: 1000 * 30,
    //             socket: {
    //                 host: process.env.REDIS_HOST
    //             }
    //         })
    //         return { store }
    //     }
    // }),
    ServeStaticModule.forRoot({
      rootPath: path.join(__dirname, 'static'),
    }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD ?? '',
      database: process.env.POSTGRES_DB,
      models: [
        User,
        Auth,
        Category,
        Product_category,
        Product,
        Mailer,
        Wishlist,
        Reviews,
        Order,
        Order_items,
        Chat,
        Message,
      ],
      autoLoadModels: true,
    }),
    UserModule,
    AuthModule,
    FilesModule,
    CategoryModule,
    ProductModule,
    OrderModule,
    OrderItemsModule,
    ProductCategoryModule,
    MailerModule,
    PaymentModule,
    AdminModule,
    WishlistModule,
    SellerModule,
    ReviewsModule,
    MessageModule,
  ],
})
export class AppModule {}
