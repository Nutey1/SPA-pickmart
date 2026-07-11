import { $api } from '@/shared/api/axios';
import type { IFilter, IProductData, IProductDataWithId } from '@/shared/lib/types';
import { $apiAuth } from '@/entities/auth/';
import { IProductsWithParams } from '../model/types/types';

const URL_API = import.meta.env.VITE_API_URL;

export const fetchProductById = async (id: number): Promise<IProductDataWithId> => {
  const response = await $api.get(`api/product/${id}`);
  return response.data;
};

export const fetchAllProduct = async ({ priceStart, priceEnd, page }: IFilter): Promise<IProductsWithParams>  => {
  const response = await $api.get(`api/product/`, {
    params: { min: priceStart, max: priceEnd, page },
  });
  return response.data;
};

export const createProduct = async (
  { title, description, price, image }: IProductData
) => {
  const formdata = new FormData();
  formdata.append('title', title);
  formdata.append('description', description);
  formdata.append('price', String(price));
  formdata.append('image', image);

  const response = await $apiAuth.post(`api/product/`, formdata);
  return response.data;
};

export const updateProduct = async ({
  id,
  title,
  description,
  price,
  image,
}: IProductDataWithId) => {
  const response = await $apiAuth.put(
    `${URL_API}api/product/${id}`,
    { title, description, price, image }
  );
  return response.data;
};

export const deleteProduct = async (product_id: number): Promise<IProductDataWithId> => {
  const reponse = await $apiAuth.delete(`api/product/${product_id}`);
  return reponse.data;
};
