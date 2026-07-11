import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createReview, deleteReview, fetchReviews, updateReview } from '@/entities/product/api/reviews';
import { useNotification } from '@/shared/hooks/useNotification';
import type { IReviewData } from '../types/types';

export const useReviewsQuery = (id: number) => {
  return useQuery({
    queryKey: ['reviews'],
    queryFn: async () => await fetchReviews(id),
  });
};

export const useCreateReviewMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: IReviewData }) =>
      await createReview(id, data),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['reviews'] });
      setNotification('Отзыв создан', 'success');
    },
    onError: (e) => setNotification(`Не удалось создать отзыв. ${e.message}`, 'error'),
  });
};

export const useUpdateReviewMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: IReviewData }) =>
      await updateReview(id,data),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['reviews'] });
      setNotification('Отзыв отредактирован', 'success');
    },
    onError: (e) => setNotification(`Не удалось отредактировать отзыв. ${e.message}`, 'error'),
  });
};

export const useDeleteReviewMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ id }: { id: number }) => await deleteReview(id),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['reviews'] });
      setNotification('Отзыв удален', 'success');
    },
    onError: (e) => setNotification(`Не удалось удалить отзыв. ${e.message}`, 'error'),
  });
};
