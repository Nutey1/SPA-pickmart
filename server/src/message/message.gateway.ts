import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessageService } from './message.service';

interface ConnectChatData {
  chat_id: number;
  user_id: number;
  limit?: number;
  offset?: number;
}

interface DisconnectChatData {
  chat_id: number;
}

interface SendMessageData {
  chat_id: number;
  user_id: number;
  text: string;
}

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class MessageGateway {
  @WebSocketServer()
  server: Server;

  constructor(private messageService: MessageService) {}

  handleConnection(client: Socket) {
    console.log('CONNECTED', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('DISCONNECTED', client.id);
  }

  @SubscribeMessage('connect_chat')
  async connectChat(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: ConnectChatData,
  ) {
    try {
      const messages = await this.messageService.getMessages(
        data.chat_id,
        data.user_id,
      );

      await client.join(`chat_${data.chat_id}`);
      return { event: 'chat_messages', data: messages };
    } catch (e: unknown) {
      const error = e instanceof Error ? e.message : 'Неизвестная ошибка';
      return {
        event: 'socket_error',
        data: {
          message: error,
        },
      };
    }
  }

  @SubscribeMessage('disconnect_chat')
  async disconnectChat(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: DisconnectChatData,
  ) {
    await client.leave(`chat_${data.chat_id}`);
    return { success: true, chat_id: data.chat_id };
  }

  @SubscribeMessage('send_message')
  async sendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: SendMessageData,
  ) {
    const message = await this.messageService.sendMessage(
      data.chat_id,
      data.user_id,
      data.text,
    );

    this.server.to(`chat_${data.chat_id}`).emit('new_message', {
      id: message.id,
      text: message.text,
      user_id: data.user_id,
      chat_id: data.chat_id,
    });

    client.emit('message_sent', { success: true, message_id: message.id });
  }
}
