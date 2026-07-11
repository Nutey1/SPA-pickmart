
import { useChat } from "@/features/chat";
import Chat from "@/features/chat/ui/Chat/Chat";
import ChatGroup from "@/features/chat/ui/ChatGroup/ChatGroup";
import ChatSideBar from "@/features/chat/ui/ChatSideBar/ChatSideBar";


const ChatPage = () => {
  const { chatId, setChatId, chatsWithSellersQuery, messages, sendMessage } = useChat();

  return (
    <ChatGroup>
      <ChatSideBar chatWithUsers={null} chatWithSellers={chatsWithSellersQuery.data} onChangeChat={setChatId} activeChatId={chatId} />
      <Chat messages={messages} chat_id={chatId} sendMessage={sendMessage} />
    </ChatGroup>
  );
};

export default ChatPage;
