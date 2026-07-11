import { $apiAuth } from '@/entities/auth';
import { IDeviceData } from '../model/types/types';

export const getMyDevices = async (): Promise<IDeviceData[]> => {
  const response = await $apiAuth.get(`api/auth`, { withCredentials: true });
  return response.data;
};

export const deleteMyDevice = async (id: string | number): Promise<IDeviceData> => {
  const response = await $apiAuth.delete(`api/auth/${id}`, { withCredentials: true });
  return response.data;
};
