import axios from 'axios';
import { jwtDecode, type JwtPayload } from 'jwt-decode';
import { create } from 'zustand';
import type { IStatusNotification, IUser } from '../../../../shared/lib/types';
import { setSeller } from '../../api/auth';

interface IAuthState {
  user: IUser;
  register: (email: string, password: string, setNotification: (text: string, status: IStatusNotification) => void) => Promise<void>;
  login: (email: string, password: string, setNotification: (text: string, status: IStatusNotification) => void) => Promise<void>;
  checkAuth: () => Promise<IUser | void>;
  logout: () => Promise<void>;
  setAccessToken: (token: string) => void;
  checkRegisterAccept: (token: string) => void;
  getUser: () => IUser,
  setSeller: () => Promise<IUser | void>
}

const URL_API = import.meta.env.VITE_API_URL

interface CustomJwtPayload extends JwtPayload {
  id: number;
  email: string;
  role: 'ADMIN' | 'SELLER' | 'USER';
}

const axiosInstance = axios.create({
  baseURL: URL_API,
  withCredentials: true,
});


let authStore: typeof useAuthStore | null = null;


const useAuthStore = create<IAuthState>((set, get) => ({
  user: {
    isAuth: false,
    id: null,
    email: null,
    role: null,
    accessToken: null,
  },

  register: async (email: string, password: string, setNotification) => {
    try {
      const response = await axiosInstance.post('api/user/register', {
        email,
        password,
      });

      setNotification('Подтвердите ваш email через почту', 'success')

    } catch (e: unknown) {
      setNotification(`Ошибка регистрации. ${(axios.isAxiosError(e) && e.response?.data?.message) ? String(e.response?.data?.message) : ''}`,'error')
    }
  },

  login: async (email: string, password: string, setNotification) => {
    try {
      const response = await axiosInstance.post(
        'api/user/login',
        {
          email,
          password,
        },
        { withCredentials: true }
      );

      const { accessToken } = response.data;

      const decodedToken = jwtDecode<CustomJwtPayload>(accessToken);
      
      set({
        user: {
          id: decodedToken.id,
          email: decodedToken.email,
          role: decodedToken.role,
          isAuth: true,
          accessToken: accessToken,
        },
      });
    } catch (e: unknown) {
      setNotification(`Ошибка авторизации. ${(axios.isAxiosError(e) && e.response?.data?.message) ? String(e.response?.data?.message) : ''}`,'error')
    }
  },

  checkAuth: async () => {
    try {
      const response = await axiosInstance.get('api/user/check');

      if (!response.data || !response.data.accessToken) {
        return set({
          user: {
            isAuth: false,
            id: null,
            email: null,
            role: null,
            accessToken: null,
          },
        });
      }
      const decodedToken = jwtDecode<CustomJwtPayload>(response.data.accessToken);
      set({
        user: {
          id: decodedToken.id,
          email: decodedToken.email,
          isAuth: true,
          role: decodedToken.role,
          accessToken: response.data.accessToken,
        },
      });

      return get().user;
    } catch (e: unknown) {
      set({
        user: {
          isAuth: false,
          id: null,
          email: null,
          role: null,
          accessToken: null,
        },
      });
      if(e instanceof Error){
        throw e;
      }
    }
  },

  logout: async () => {
    try {
      await axiosInstance.get('api/user/logout');
      set({
        user: {
          isAuth: false,
          id: null,
          email: null,
          role: null,
          accessToken: null,
        },
      });
    } catch (e: unknown) {
      if(e instanceof Error){
        throw e;
      }
    }
  },

  setAccessToken: (token: string) => {
    set((state) => ({
      user: {
        ...state.user,
        accessToken: token,
      },
    }));
  },

  checkRegisterAccept: async (token: string) => {
    try {
      const response = await axiosInstance.post(`api/user/register/${token}`);
      return response.data

    } catch (e: unknown) {
      if(e instanceof Error){
        throw e;
      }
    }
  },

  getUser: () => {
    return get().user
  },

  setSeller: async () => {
    try{
      const data = await setSeller()
      console.log(data)
      get().checkAuth()
    } catch (e) {
      if(e instanceof Error){
        throw e;
      }
    }
  }
}));


authStore = useAuthStore;

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const origReq = error.config;

    if (error.response?.status === 401 && !origReq._retry) {
      origReq._retry = true;
      try {
        if (authStore) {
          const response = await axiosInstance.post('api/user/refresh', {}, { withCredentials: true });
          const { accessToken } = response.data;

          authStore.getState().setAccessToken(accessToken);

          origReq.headers.Authorization = `Bearer ${accessToken}`;
          return axiosInstance(origReq);
        }
      } catch (e: unknown) {
        if (authStore) {
          await authStore.getState().logout();
          window.location.href = '/auth';
        }
        return Promise.reject(e);
      }
    }
    return Promise.reject(error);
  }
);


export { useAuthStore, axiosInstance };
