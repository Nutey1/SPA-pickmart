import { Request } from 'express';
import { Op } from 'sequelize';
import { IUserReq } from '../user/interfaces/user.interface';

export interface IRequestWithUser extends Request {
  user: IUserReq;
  headers: {
    authorization?: string;
  };
  cookies: {
    refresh_token?: string;
  };
}

export interface IYooKassaPaymentNotification {
  type: 'notification';
  event:
    | 'payment.succeeded'
    | 'payment.waiting_for_capture'
    | 'payment.canceled';
  object: {
    id: string;
    status: string;
    paid: boolean;
    amount: {
      value: string;
      currency: string;
    };
    metadata: {
      order_id: number;
    };
    created_at: string;
  };
}

export interface JwtPayload {
  id: number;
  email: string;
  role: string;
}

export interface IBodyYooKassa extends Request {
  body: IYooKassaPaymentNotification;
}

export interface ProductWhereInput {
  price?: {
    [Op.gte]?: number;
    [Op.lte]?: number;
  };
  [Op.or]?: Array<{
    title?: { [Op.like]: string };
    description?: { [Op.like]: string };
  }>;
}

export type IUserRole = 'USER' | 'SELLER' | 'ADMIN';

export interface IJwtPayload {
  id: number;
  email: string;
  role: IUserRole;
}

export type ProductUpdateData = {
  title?: string;
  description?: string;
  price?: number;
  image?: string;
};

export interface ISellerOrderItem {
  order_item_id: number;
  order_id: number;
  title: string;
  quantity: number;
  price: number;
  item_status: string;
  order_status: string;
}
