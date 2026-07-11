import { $api } from '@/shared/api/axios';
import type { ICategoryData } from '@/shared/lib/types';
import { $apiAuth } from '@/entities/auth';
import type { ICreateCategoryAttribute } from '../model/types/types';


export const getCategory = async (): Promise<ICategoryData[]> => {
  const response = await $api.get(`api/product-category`);
  return response.data;
};

export const createCategory = async ({ title, description }: ICreateCategoryAttribute): Promise<ICategoryData> => {
  const response = await $apiAuth.post(`api/product-category`, {title, description});
  return response.data;
};


export const deleteCategory = async (category_id: number): Promise<ICategoryData> => {
  const response = await $apiAuth.delete(`api/product-category/${category_id}`, );
  return response.data;
};
