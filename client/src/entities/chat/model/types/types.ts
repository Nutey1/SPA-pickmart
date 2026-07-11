import { IUserData } from "@/shared/lib/types";

export interface IUserChatData {
    id: number;
    user_id: number;
    createdAt: string;
    updatedAt: string;
    user: IUserData;
}

export interface ISellerChatData {
    id: number;
    seller_id: number;
    createdAt: string;
    updatedAt: string;
    seller: IUserData;
}

export interface IMessageData {
    id: number
    chat_id: number;
    createdAt: string;
    updatedAt: string;
    text: string
    user_id: number
    user: IUserData
}