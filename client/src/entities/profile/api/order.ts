import { $apiAuth } from '@/entities/auth';
import type { IAddItemAtOrder, IAddItemData, IOrderData, IOrderHistoryData, IPaymentURLData, ISuccessOrderData } from '../model/types/types';

export const fetchOrder = async (): Promise<IOrderData> => {
    const response = await $apiAuth.get(`api/order`);
    return response.data;
};

export const fetchOrderHistory = async (): Promise<ISuccessOrderData[]> => {
    const response = await $apiAuth.get(`api/order/history`);
    return response.data;
};

export const fetchOrderById = async (order_id: number): Promise<IOrderHistoryData> => {
    const response = await $apiAuth.get(`api/order/history/${order_id}`);
    return response.data;
};

export const deleteOrderById = async (order_id: number): Promise<IAddItemData> => {
    const response = await $apiAuth.delete(`api/order/${order_id}`);
    return response.data;
};

export const addItemAtOrder = async (
  { product_id, quantity }: IAddItemAtOrder
): Promise<IAddItemData> => {
    const response = await $apiAuth.post(
      `api/order/`,
      { product_id, quantity }
    );
    return response.data;
};

export const getPaymentURL = async (): Promise<IPaymentURLData> => {
    const response = await $apiAuth.get(`api/order/payment`);
    return response.data;
};
