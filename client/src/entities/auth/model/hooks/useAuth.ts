import { useAuthStore } from "./useAuthStore";

export const useAuth = () => {
  const { user, register, login, checkAuth, logout, checkRegisterAccept, getUser, setSeller } = useAuthStore();

  return {
    user,
    isAuth: user?.isAuth,
    isAdmin: user?.role === 'ADMIN',
    isUser: user?.role === 'USER',
    isSeller: user?.role === 'SELLER',
    register,
    login,
    checkAuth,
    logout,
    checkRegisterAccept,
    getUser,
    setSeller
  };
};
