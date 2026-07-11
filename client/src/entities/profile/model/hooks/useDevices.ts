import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteMyDevice, getMyDevices } from '@/entities/profile/api/auth';
import { useNotification } from '@/shared/hooks/useNotification';

export const useDeviceQuery = () => {
  return useQuery({
    queryKey: ['devices'],
    queryFn: async () => await getMyDevices(),
  });
};

export const useDeleteDeviceMutation = () => {
  const client = useQueryClient();
  const { setNotification } = useNotification();
  return useMutation({
    mutationFn: async ({ token_id }: { token_id: number }) => await deleteMyDevice(token_id),
    onSuccess: (_, variables) => {
      client.invalidateQueries({ queryKey: ['devices'] });
      client.invalidateQueries({ queryKey: ['devices', variables.token_id] });
      setNotification('Устройство успешно отключено', 'success');
    },
    onError: (e) => setNotification(`Ошибка отключения устройства. ${e.message}`, 'error')
  });
};
