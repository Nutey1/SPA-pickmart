import { useChat } from "@/features/chat";
import Chat from "@/features/chat/ui/Chat/Chat";
import ChatGroup from "@/features/chat/ui/ChatGroup/ChatGroup";
import ChatSideBar from "@/features/chat/ui/ChatSideBar/ChatSideBar";


const SellerChatPage = () => {
  const { chatId, setChatId, chatsWithUsersQuery, messages, sendMessage } = useChat();

  return (
    <ChatGroup>
      <ChatSideBar chatWithSellers={null} chatWithUsers={chatsWithUsersQuery.data} onChangeChat={setChatId} activeChatId={chatId} />
      <Chat messages={messages} chat_id={chatId} sendMessage={sendMessage} />
    </ChatGroup>
  );
};

export default SellerChatPage;
