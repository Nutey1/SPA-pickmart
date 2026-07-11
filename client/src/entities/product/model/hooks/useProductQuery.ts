import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createProduct,
  deleteProduct,
  fetchAllProduct,
  fetchProductById,
  updateProduct,
} from '../../api/product';
import { useNotification } from '@/shared/hooks/useNotification';
import { IFilter, IProductData, IProductDataWithId } from '@/shared/lib/types';

export const useProductsQuery = (data: IFilter) => {
  return useQuery({
    queryKey: ['products', data],
    queryFn: async () => await fetchAllProduct(data),
  });
};

export const useProductByIdQuery = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => await fetchProductById(id),
  });
};

export const useCreateProductMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async (data: IProductData) => {
      return await createProduct(data);
    },
    onSuccess: () => {
      setNotification('Товар создан', 'success');
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (e) =>  setNotification(`Ошибка создания товара. ${e.message}`, 'error'),
  });
};

export const useUpdateProductMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async (data: IProductDataWithId) => await updateProduct(data),
    onSuccess: (_, variables) => {
      setNotification('Товар успешно изменён', 'success');
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
    },
    onError: (e) =>  setNotification(`Ошибка изменения товара. ${e.message}`, 'error'),
  });
};

export const useDeleteProductMutation = () => {
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ id }: { id: number }) => {
      await deleteProduct(id);
    },
    onSuccess: (_, variables) => {
      setNotification('Товар удален', 'success');
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
    },
    onError: (e) =>  setNotification(`Ошибка удаления товара. ${e.message}`, 'error'),
  });
};
