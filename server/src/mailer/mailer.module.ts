import { forwardRef, Module } from '@nestjs/common';
import { MailerService } from './mailer.service';
import { UserModule } from '../user/user.module';
import { MailerController } from './mailer.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import Mailer from './mailer.model';

@Module({
  providers: [MailerService],
  imports: [forwardRef(() => UserModule), SequelizeModule.forFeature([Mailer])],
  controllers: [MailerController],
  exports: [MailerService],
})
export class MailerModule {}
