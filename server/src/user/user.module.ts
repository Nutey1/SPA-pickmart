import { forwardRef, Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { AuthModule } from '../auth/auth.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model';
import { MailerModule } from '../mailer/mailer.module';
import { RequestIpModule } from 'nest-request-ip';

@Module({
  providers: [UserService],
  controllers: [UserController],
  imports: [
    forwardRef(() => AuthModule),
    SequelizeModule.forFeature([User]),
    forwardRef(() => MailerModule),
    RequestIpModule.forRoot({
      localIpAddress: '0.0.0.0',
    }),
  ],
  exports: [UserService],
})
export class UserModule {}
