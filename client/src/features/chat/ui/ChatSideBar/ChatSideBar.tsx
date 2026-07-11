import { Box, Divider, Paper, ScrollArea, Text } from '@mantine/core';
import ChatUserItem from '../ChatUserItem/ChatUserItem';
import type { ISellerChatData, IUserChatData } from '@/entities/chat';

interface IChatSideBarProps {
  chatWithUsers?: IUserChatData[] | null
  chatWithSellers?: ISellerChatData[] | null
  onChangeChat: (chat_id: number) => void
  activeChatId: number | null
}

const ChatSideBar = ({ chatWithUsers, chatWithSellers, onChangeChat, activeChatId }: IChatSideBarProps) => {

  return (
    <Paper w={280} h="100%">
      <Divider />
      <ScrollArea h="100%">
        {chatWithUsers ?
          chatWithUsers.map((chat) => (
            <Box key={chat.id}>
              <ChatUserItem
                onChangeChat={onChangeChat}
                chat_id={chat.id}
                email={chat.user.email!}
                active={activeChatId === chat.id}
              />
              <Divider mx="sm" />
            </Box>
          )) :
          <>
            <Text p='sm' className='text-center'>У вас пока нет чатов</Text>
            <Divider mx="sm" />
          </>
        }
        {chatWithSellers ?
          chatWithSellers.map((chat) => (
            <Box key={chat.id}>
              <ChatUserItem
                onChangeChat={onChangeChat}
                chat_id={chat.id}
                email={chat.seller.email!}
                active={activeChatId === chat.id}
              />
              <Divider mx="sm" />
            </Box>
          )) :
          <>
            <Text p='sm' className='text-center'>У вас пока нет чатов</Text>
            <Divider mx="sm" />
          </>
        }
      </ScrollArea>
    </Paper>
  );
};

export default ChatSideBar;
