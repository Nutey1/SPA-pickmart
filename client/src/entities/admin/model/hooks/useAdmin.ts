import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAllProduct, fetchProductById, getUsers, setBlockProduct, setBlockUser, setRoleUser, setUnblockProduct, setUnblockUser } from '@/entities/admin/api/admin';
import { useNotification } from '@/shared/hooks/useNotification';
import type { IFilter, IUserRole } from '@/shared/lib/types';

export const useUserQuery = () => {
  return useQuery({
    queryKey: ['users_admin'],
    queryFn: async () => await getUsers(),
  });
};

export const useSetRoleUserMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ role, user_id }: { role: IUserRole, user_id: number }) =>
      await setRoleUser({ role, user_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users_admin'] });
      setNotification('Роль успешна изменена', 'success');
    },
    onError: () => {
      setNotification('Роль не была изменена', 'error');
    },
  });
};

export const useBlockUserMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ blockReason, user_id }: { blockReason: string; user_id: number }) =>
      await setBlockUser({ blockReason, user_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users_admin'] });
      setNotification('Пользователь был успешно заблокирован', 'success');
    },
    onError: (e) =>  setNotification(`Ошибка блокировки пользователя ${e.message}`, 'error'),
  });
};

export const useUnBlockUserMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ user_id }: { user_id: number }) => await setUnblockUser({ user_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users_admin'] });
      setNotification('Пользователь был успешно разблокирован', 'success');
    },
    onError: (e) => setNotification(`Ошибка разблокировки пользователя. ${e.message}`, 'error'),
  });
};

export const useProductAdminByIdQuery = (product_id: number) => {
  return useQuery({
    queryKey: ['product_admin', product_id],
    queryFn: async () => await fetchProductById(product_id),
  });
};

export const useProductsAdminQuery = (data: IFilter) => {
  return useQuery({
    queryKey: ['products_admin', data.page, data.priceEnd, data.priceStart],
    queryFn: async () => await fetchAllProduct(data),
  });
};

export const useBlockProductAdminMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ blockReason, product_id }: { blockReason: string; product_id: number }) =>
      await setBlockProduct({ blockReason, product_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products_admin'] });
      setNotification('Продукт был успешно заблокирован', 'success');
    },
    onError: (e) => setNotification(`Ошибка блокировки продукта. ${e.message}`, 'error'),
  });
};

export const useUnblockProductAdminMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ product_id }: { product_id: number }) =>
      await setUnblockProduct({ product_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products_admin'] });
      setNotification('Продукт был успешно разблокирован', 'success');
    },
    onError: (e) => setNotification(`Ошибка разблокировки продукта. ${e.message}`, 'error'),
  });
};
