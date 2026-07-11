import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../model/hooks/useAuthStore";

const URL_API = import.meta.env.VITE_API_URL;

const $apiAuth = axios.create({
    baseURL: URL_API
})

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean; 
}

$apiAuth.interceptors.request.use((config: InternalAxiosRequestConfig):  InternalAxiosRequestConfig => {
    const token = useAuthStore.getState().user?.accessToken

    if(token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

$apiAuth.interceptors.request.use(
    (response) => response, 
    async (error) => {
        const originalRequest = error.config as CustomAxiosRequestConfig

        if(error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            const { checkAuth, logout } = useAuthStore.getState()

            try {

                await checkAuth()

                const { user } = useAuthStore.getState()
                const newToken = user?.accessToken

                if(newToken) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`
                    return $apiAuth(originalRequest)
                }
                
            } catch(e) {
                logout()
                return Promise.reject(e)
            }
        }

        return Promise.reject(error)
    }
)
export { $apiAuth }