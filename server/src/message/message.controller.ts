import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { MessageService } from './message.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { IRequestWithUser } from '../types/types';

@ApiTags('Дейсвтия с чатом')
@Controller('chat')
export class MessageController {
  constructor(private messageService: MessageService) {}

  @Get('/seller')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  getChatsForSeller(@Req() req: IRequestWithUser) {
    const data = this.messageService.getMyChatsWithUsers(req.user.id);
    return data;
  }

  @Get('/user')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  getChatsForUser(@Req() req: IRequestWithUser) {
    return this.messageService.getMyChatsWithSellers(req.user.id);
  }

  @Post('/user')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  createChatWithSeller(
    @Req() req: IRequestWithUser,
    @Body('seller_id') seller_id: number,
  ) {
    return this.messageService.createChat(req.user.id, seller_id);
  }

  // @Post('/seller')
  // @ApiBearerAuth('JWT-auth')
  // @UseGuards(JwtAuthGuard)
  // createChatWithUser(@Req() req, @Body('user_id') user_id: number) {
  //     return this.messageService.createChat(req.user.id, user_id)
  // }
}
