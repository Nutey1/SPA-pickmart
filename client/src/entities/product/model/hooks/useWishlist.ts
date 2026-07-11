import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addWishlist, deleteWishlist, fetchWishlist } from '@/entities/product/api/wishlist';
import { useAuth } from '@/entities/auth';
import { useNotification } from '@/shared/hooks/useNotification';

export const useWishlistQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => await fetchWishlist(),
    enabled: !!user?.accessToken,
  });
};

export const useAddWishlistMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ product_id }: { product_id: number }) =>
      await addWishlist({ product_id }),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['wishlist'] });
      setNotification('Добавлено в избранное', 'success');
    },
    onError: (e) => {
      client.invalidateQueries({ queryKey: ['wishlist'] });
      setNotification(`Ошибка добавления избранного. ${e.message}`, 'error');
    },
  });
};

export const useDeleteWishlistMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ product_id }: { product_id: number }) =>
      await deleteWishlist(product_id),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['wishlist'] });
      setNotification('Убрано из избранного', 'success');
    },
    onError: (e) => {
      client.invalidateQueries({ queryKey: ['wishlist'] });
      setNotification(`Ошибка удаления из избранного. ${e.message}`, 'error');
    },
  });
};
