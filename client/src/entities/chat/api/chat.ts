import type { IUser } from '@/shared/lib/types';
import { $apiAuth } from '@/entities/auth/api/axios';
import type { ISellerChatData, IUserChatData } from '../model/types/types';

export const getChatsWithSellers = async (): Promise<ISellerChatData[]> => {
  const response = await $apiAuth.get(`api/chat/user`);
  return response.data;
};

export const getChatsWithUsers = async (): Promise<IUserChatData[]> => {
  const response = await $apiAuth.get(`api/chat/seller`);
  return response.data;
};


export const createChatWithSeller = async (
  user: IUser,
  seller_id: number
): Promise<IUserChatData> => {
  const response = await $apiAuth.post('api/chat/user', { user_id: user.id, seller_id });
  return response.data;
};
