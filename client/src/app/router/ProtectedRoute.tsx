import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import type { UserRole } from '@/features/auth/types/auth.types';
import { getHomeRouteForRole } from '@/features/auth/utils/getHomeRouteForRole';
import { useAuth } from '@/shared/hooks/useAuth';
import { Spinner } from '@/shared/ui';

export interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
  children: ReactNode;
}

export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, user } = useAuth();

  if (isInitializing) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg-app text-primary-500">
        <Spinner size="lg" label="Restoring session" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={getHomeRouteForRole(user.role)} replace />;
  }

  return <>{children}</>;
}
