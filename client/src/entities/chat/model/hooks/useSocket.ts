import { io, Socket } from 'socket.io-client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createChatWithSeller, getChatsWithSellers, getChatsWithUsers } from '@/entities/chat/api/chat';
import { useNotification } from '@/shared/hooks/useNotification';
import { useAuth } from '@/entities/auth/model/hooks/useAuth';
import type { IMessageData } from '../types/types';



const URL_API = import.meta.env.VITE_API_URL

export const useSocket = () => {
  const { user, isAuth } = useAuth();
  const { setNotification } = useNotification();
  const queryClient = useQueryClient();
  const socketRef = useRef<Socket | null>(null);
  const [chatId, setChatId] = useState<number| null>(null);
  const [messages, setMessages] = useState<IMessageData[]>([]);

  useEffect(() => {
    if (!isAuth || !user) {
      setNotification('Вы не авторизованны', 'error');
      return;
    }

    const socket = io(URL_API, {
      auth: { token: user.accessToken },
    });

    socketRef.current = socket;

    socket.on('disconnect', () => {
      setNotification('Вы отключились от чата', 'success');
    });

    socket.on('socket_error', (data) => {
      setNotification(data.message, 'error');
    });

    socket.on('new_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('chat_messages', (data) => {
      setMessages(data);
    });

    return () => {
      socket.off('new_message');
      socket.off('socket_error');
      socket.off('chat_messages');
      socket.off('disconnect');

      socket.disconnect();
    };
  }, [isAuth, user, setNotification]);

  useEffect(() => {
    if (!socketRef.current) return;
    if (chatId == undefined || chatId == null) return;
    if (!user) return;

    socketRef.current.emit('connect_chat', {
      chat_id: chatId,
      user_id: user.id,
      limit: 20,
      offset: 0,
    });

    return () => {
      socketRef.current?.emit('disconnect_chat', {
        chat_id: chatId,
      });
    };
  }, [chatId, user]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!socketRef.current) return;
      if (chatId === undefined || chatId === null) return;
      if (!user) return;

      socketRef.current.emit('send_message', {
        chat_id: chatId,
        user_id: user.id,
        text,
      });
    },
    [chatId, user]
  );

  const chatsWithSellersQuery = useQuery({
    queryKey: ['chats_with_sellers'],
    queryFn: async () => await getChatsWithSellers(),
    enabled: !!isAuth && !!user?.accessToken,
  });
  
  const chatsWithUsersQuery = useQuery({
    queryKey: ['chats_with_users'],
    queryFn: async () => await getChatsWithUsers(),
    enabled: !!isAuth && !!user?.accessToken,
  });

  const createChatWithSellerMutation = useMutation({
    mutationFn: async ({ seller_id }: { seller_id: number }) =>
      await createChatWithSeller(user, seller_id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
      setNotification('Чат был создан', 'success');
    },
    onError: (e) => {
      setNotification(`Чат не был создан. ${e.message}`, 'error');
    },
  });

  return {
    messages,
    setMessages,
    chatId,
    setChatId,
    sendMessage,
    chatsWithSellersQuery,
    chatsWithUsersQuery,
    createChatWithSellerMutation,
  };
};
