import type { UserRole } from '@/features/auth/types/auth.types';

export function getHomeRouteForRole(role: UserRole): string {
  return role === 'ADMIN' ? '/admin/dashboard' : '/dashboard';
}
