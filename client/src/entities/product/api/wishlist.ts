
import { $apiAuth } from '@/entities/auth/api/axios';
import type { IWishItemData } from '../model/types/types';

const URL_API = import.meta.env.VITE_API_URL;

export const fetchWishlist = async (): Promise<IWishItemData[]> => {
    const response = await $apiAuth.get(`${URL_API}api/wishlist`, );
    return response.data;
};

export const addWishlist = async ({ product_id }: { product_id: number }): Promise<IWishItemData> => {
    const response = await $apiAuth.post(
      `${URL_API}api/wishlist`,
      { product_id }
    );
    return response.data;
};

export const deleteWishlist = async (product_id: number): Promise<IWishItemData> => {
    const response = await $apiAuth.delete(`${URL_API}api/wishlist/${product_id}`, );
    return response.data;
};
