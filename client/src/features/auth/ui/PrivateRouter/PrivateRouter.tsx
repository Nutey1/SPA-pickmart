import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/entities/auth';

interface IPrivateRouterProps {
  roles: string[] | null;
}

const PrivateRouter = ({ roles }: IPrivateRouterProps) => {
  const { user } = useAuth();

  if (!user.isAuth || !user.role) return <Navigate to="/auth" replace />;

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default PrivateRouter;
