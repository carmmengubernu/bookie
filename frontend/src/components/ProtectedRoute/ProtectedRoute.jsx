import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (user.isLoading) {
    return <p>Loading...</p>;
  }

  if (!user.isAuthenticated) {
    return (
      <Navigate
        to='/sign-in'
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
