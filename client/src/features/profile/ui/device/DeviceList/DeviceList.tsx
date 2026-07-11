import { useDeleteDeviceMutation, useDeviceQuery } from '@/entities/profile';
import DeviceItem from '../DeviceItem/DeviceItem';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import { useAuth } from '@/entities/auth';

const DeviceList = () => {
  const { checkAuth } = useAuth();
  const { data, isLoading, error } = useDeviceQuery();
  const delteDeviceMutation = useDeleteDeviceMutation();

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  const handleDeleteDevice = async (token_id: number) => {
    await delteDeviceMutation.mutateAsync({ token_id });
    await checkAuth();
  };

  return (
    <>
      {data &&
        data.map((device) => (
          <DeviceItem
            onDelete={handleDeleteDevice}
            key={device.id}
            id={device.id}
            createdAt={device.createdAt}
            expiresAt={device.expiresAt}
            ip_address={device.ip_address}
            browser={device.browser}
          />
        ))}
    </>
  );
};

export default DeviceList;
