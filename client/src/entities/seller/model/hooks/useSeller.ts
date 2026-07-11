import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/entities/auth';
import { createSellerProduct, deleteSellerProductById, fetchSellerAllOrders, fetchSellerAllProducts, fetchSellerProductById, updateSellerProduct, updateSellerStatusOrderById } from '@/entities/seller/api/seller';
import { useNotification } from '@/shared/hooks/useNotification';
import type { IProductCreationAttirbute, IUpdateProductParams } from '@/entities/product';
import type { IOrderStatusType } from '@/shared/lib/types';

export const useSellerAllProductsQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['seller_product'],
    queryFn: async () => await fetchSellerAllProducts(),
    enabled: !!user?.accessToken,
  });
};

export const useCreateSellerProductMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async (data: IProductCreationAttirbute) => await createSellerProduct(data),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['seller_product'] });
      setNotification('Продукт успешно создан', 'success');
    },
    onError: (e) => setNotification(`Ошибка создания продукта. ${e.message}`, 'error'),
  });
};

export const useSellerProductByIdQuery = (product_id: number) => {
  return useQuery({
    queryKey: ['seller_product', product_id],
    queryFn: async () => await fetchSellerProductById(product_id),
  });
};

export const useUpdateSellerProductMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ product_id, title, description, price, image }: IUpdateProductParams) => {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('price', String(price));
      if (image) {
        formData.append('image', image);
      }
      return await updateSellerProduct(product_id, formData);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['seller_product'] });
      setNotification('Продукт успешно изменён', 'success');
    },
    onError: (e) => setNotification(`Ошибка изменения продукта. ${e.message}`, 'error'),
  });
};

export const useDeleteSellerProductMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ product_id }: { product_id: number }) =>
      await deleteSellerProductById(product_id),
    onSuccess: (_, variables) => {
      client.invalidateQueries({ queryKey: ['seller_product', variables.product_id] });
      setNotification('Продукт успешно удален', 'success');
    },
    onError: (e) => setNotification(`Ошибка удаления продукта. ${e.message}`, 'error'),
  });
};

export const useSellerAllOrdersQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['seller_order'],
    queryFn: async () => await fetchSellerAllOrders(),
    enabled: !!user?.accessToken,
  });
};

export const useSellerOrderByIdQuery = (order_id: number) => {
  return useQuery({
    queryKey: ['seller_order', order_id],
    queryFn: async () => await fetchSellerProductById(order_id),
  });
};

export const useUpdateSellerStatusOrderMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ order_id, status }: { order_id: number; status: IOrderStatusType }) =>
      await updateSellerStatusOrderById(order_id, status),
    onSuccess: (_, variables) => {
      client.invalidateQueries({ queryKey: ['seller_product', variables.order_id] });
      setNotification('Статус продукта изменен', 'success');
    },
    onError: (e) => setNotification(`Ошибка изменения статуса продукта. ${e.message}`, 'error'),
  });
};
