import { $api } from '@/shared/api/axios';
import { IFilter, IProductDataWithId, IUserData, IUserRole } from '@/shared/lib/types';
import { $apiAuth } from '@/entities/auth/api/axios';
import { IProductsWithParams } from '@/entities/product/model/types/types';

export const getUsers = async (): Promise<IUserData[]> => {
  const response = await $apiAuth.get(`api/admin/user`);
  return response.data;
};

export const setRoleUser = async ({ role, user_id }: { role: IUserRole, user_id: number}) => {
  const response = await $apiAuth.post(
    `api/admin/user`,
    { role, user_id },
  );
  return response.data;
};

export const setBlockUser = async ({ blockReason, user_id }: { blockReason: string, user_id: number}) => {
  const response = await $apiAuth.post(
    `api/admin/user/block`,
    { blockReason, user_id }
  );

  return response.data;
};

export const setUnblockUser = async ({ user_id }: { user_id: number}) => {
  const response = await $apiAuth.post(
    `api/admin/user/unblock`,
    { user_id },
  );
  return response.data;
};

export const setBlockProduct = async ({ blockReason, product_id }: { blockReason: string, product_id: number}) => {
  const response = await $apiAuth.post(
    `api/admin/product/block`,
    { blockReason, product_id }
  );
  return response.data;
};

export const setUnblockProduct = async ({ product_id }: { product_id: number}) => {
  const response = await $apiAuth.post(
    `api/admin/product/unblock`,
    { product_id }
  );
  return response.data;
};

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