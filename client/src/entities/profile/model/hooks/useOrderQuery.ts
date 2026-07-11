import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addItemAtOrder,
  deleteOrderById,
  fetchOrder,
  fetchOrderById,
  fetchOrderHistory,
  getPaymentURL,
} from '../../api/order';
import { useAuth } from '@/entities/auth/model/hooks/useAuth';
import { useNotification } from '@/shared/hooks/useNotification';
import type { IAddItemAtOrder } from '../types/types';

//
export const useOrderQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['order'],
    queryFn: async () => await fetchOrder(),
    enabled: !!user?.accessToken,
  });
};

export const useOrderMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: (data: IAddItemAtOrder) => addItemAtOrder(data),
    onSuccess: () => {
      setNotification('Товар добавлен в заказ', 'success');
      client.invalidateQueries({ queryKey: ['order'] });
    },
    onError: (e) => setNotification(`Ошибка товар не был добавлен в корзину. ${e.message}`, 'error'),
  });
};

export const useDeleteOrderMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ id }: { id: number }) => await deleteOrderById(id),
    onSuccess: () => {
      setNotification('Товар удален из корзины', 'success');
      client.invalidateQueries({ queryKey: ['order'] });
    },
    onError: (e) => setNotification(`Ошибка товар не был удален. ${e.message}`, 'error'),
  });
};

export const useHistoryOrdersQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['order_history'],
    queryFn: async () => await fetchOrderHistory(),
    enabled: !!user?.accessToken,
  });
};

export const useCurrentOrderQuery = (order_id: number) => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['order_history', order_id],
    queryFn: async () => await fetchOrderById(order_id),
    enabled: !!user?.accessToken,
  });
};

export const usePaymentMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async () => await getPaymentURL(),
    onSuccess: (data) => {
      client.invalidateQueries({ queryKey: ['order', 'order_history'] });
      window.location.href = data.confirmation.confirmation_url;
    },
    onError: (e) => setNotification(`Ошибка создания платежа. ${e.message}`, 'error'),
  });
};
