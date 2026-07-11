import { Module } from '@nestjs/common';
import { MessageGateway } from './message.gateway';
import { MessageService } from './message.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Chat } from './chat.model';
import { Message } from './message.model';
import { MessageController } from './message.controller';
import { UserModule } from '../user/user.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  providers: [MessageGateway, MessageService],
  imports: [
    SequelizeModule.forFeature([Chat, Message]),
    UserModule,
    AuthModule,
  ],
  controllers: [MessageController],
})
export class MessageModule {}
