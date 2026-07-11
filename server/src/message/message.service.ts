import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Chat } from './chat.model';
import { Message } from './message.model';
import { User } from '../user/user.model';
import { UserService } from '../user/user.service';
import * as Sentry from '@sentry/node';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(Chat) private chatRepository: typeof Chat,
    @InjectModel(Message) private messageRepository: typeof Message,
    private userService: UserService,
  ) {}

  private async checkChat(chat_id: number) {
    try {
      const chat = await this.chatRepository.findByPk(chat_id);
      if (!chat) {
        throw new NotFoundException('Чат не найден');
      }
      return chat;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  private async checkUsersForChat(chat_id: number, user_id: number) {
    try {
      const chat = await this.checkChat(chat_id);
      if (user_id !== chat.user_id && user_id !== chat.seller_id) {
        throw new ConflictException('Пользователь не принадлежит чату');
      }
      return chat;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async sendMessage(chat_id: number, user_id: number, text: string) {
    try {
      await this.checkUsersForChat(chat_id, user_id);
      return await this.messageRepository.create({
        text,
        user_id,
        chat_id,
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getMessages(chat_id: number, user_id: number) {
    try {
      await this.checkUsersForChat(chat_id, user_id);
      const messages = await this.messageRepository.findAll({
        where: { chat_id },
        include: [
          {
            model: User,
            as: 'user',
            attributes: { exclude: ['password'] },
          },
        ],
        order: [['createdAt', 'ASC']],
      });
      return messages;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async createChat(user_id: number, seller_id: number) {
    try {
      if (user_id === seller_id) {
        throw new ConflictException('Нельзя создать чат с собой');
      }

      await this.userService.checkUserById(user_id);
      await this.userService.checkUserById(seller_id);

      const existChat = await this.chatRepository.findOne({
        where: {
          user_id: user_id,
          seller_id: seller_id,
        },
      });
      if (existChat) return existChat;

      return await this.chatRepository.create({
        user_id: user_id,
        seller_id: seller_id,
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getMyChatsWithSellers(user_id: number) {
    try {
      const data = await this.chatRepository.findAll({
        where: { user_id },
        include: [
          { model: User, as: 'user', attributes: { exclude: ['password'] } },
          { model: User, as: 'seller', attributes: { exclude: ['password'] } },
        ],
      });

      return data;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getMyChatsWithUsers(seller_id: number) {
    try {
      const data = await this.chatRepository.findAll({
        where: { seller_id },
        include: [
          { model: User, as: 'user', attributes: { exclude: ['password'] } },
          { model: User, as: 'seller', attributes: { exclude: ['password'] } },
        ],
      });

      return data;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
