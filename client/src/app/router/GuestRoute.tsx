import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { getHomeRouteForRole } from '@/features/auth/utils/getHomeRouteForRole';
import { useAuth } from '@/shared/hooks/useAuth';
import { Spinner } from '@/shared/ui';

export function GuestRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isInitializing, user } = useAuth();

  if (isInitializing) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg-app text-primary-500">
        <Spinner size="lg" label="Checking session" />
      </div>
    );
  }

  if (isAuthenticated && user) {
    return <Navigate to={getHomeRouteForRole(user.role)} replace />;
  }

  return <>{children}</>;
}
