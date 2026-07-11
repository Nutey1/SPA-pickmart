import { IOrderStatusType, IProductDataWithId } from '@/shared/lib/types';
import { $apiAuth } from '@/entities/auth';
import type { IProductCreationAttirbute } from '@/entities/product';
import type { IDataOrderBySeller } from '../model/types/types';

const URL_API = import.meta.env.VITE_API_URL;

export const fetchSellerAllProducts = async (): Promise<IProductDataWithId[]> => {
    const response = await $apiAuth.get(`${URL_API}api/seller/product`, );
    return response.data;
};

export const fetchSellerProductById = async (product_id: number) => {
    const response = await $apiAuth.get(`${URL_API}api/seller/product/${product_id}`);
    console.log(response.data)
    return response.data;
};

export const createSellerProduct = async ({ title, description, price, image }: IProductCreationAttirbute) => {
    const formdata = new FormData();
    formdata.append('title', title);
    formdata.append('description', description);
    formdata.append('price', String(price));
    formdata.append('image', image);

    const response = await $apiAuth.post(`${URL_API}api/product/`, formdata, );
    return response.data
};

export const updateSellerProduct = async (product_id: number, formData: FormData) => {
    const reponse = await $apiAuth.put(`${URL_API}api/product/${product_id}`, formData, );
    return reponse.data;
};

export const deleteSellerProductById = async (product_id: number) => {
    const response = await $apiAuth.delete(`${URL_API}api/seller/product/${product_id}`);
    return response.data;
};


export const fetchSellerAllOrders = async (): Promise<IDataOrderBySeller[]> => {
    const response = await $apiAuth.get(`${URL_API}api/seller/order/`);
    return response.data;
};

export const fetchSellerOrderById = async (order_id: number):  Promise<IDataOrderBySeller> => {
    const response = await $apiAuth.get(`${URL_API}api/seller/order/${order_id}`, );
    return response.data;
};

export const updateSellerStatusOrderById = async (order_id: number, status: IOrderStatusType) => {
    const response = await $apiAuth.post(
      `${URL_API}api/seller/order/${order_id}`,
      { status }
    );
    return response.data;
};
