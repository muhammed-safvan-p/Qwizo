import { useEffect, useState } from 'react';
import { adminApi } from '@/features/admin/api/adminApi';
import type { AdminUser } from '@/features/admin/types/admin.types';
import { ApiClientError } from '@/shared/api/apiError';

export function useAdminUserDetail(userId: string | undefined) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!userId) {
      return;
    }

    let cancelled = false;

    adminApi
      .getUserById(userId)
      .then((response) => {
        if (cancelled) return;
        setUser(response.data.user);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiClientError) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Failed to load user details.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId, reloadCount]);

  const refetch = () => {
    if (!userId) return;
    setIsLoading(true);
    setReloadCount((prev) => prev + 1);
  };

  const toggleSuspension = async () => {
    if (!user || isUpdatingStatus) return;

    setIsUpdatingStatus(true);
    setStatusMessage(null);
    setStatusError(null);

    try {
      const nextSuspended = !user.isSuspended;
      const response = await adminApi.updateUserStatus(user.id, {
        isSuspended: nextSuspended,
      });
      setUser(response.data.user);
      setStatusMessage(
        response.message || (nextSuspended ? 'User suspended.' : 'User reactivated.'),
      );
    } catch (error: unknown) {
      if (error instanceof ApiClientError) {
        setStatusError(error.message);
      } else {
        setStatusError('Failed to update user status.');
      }
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  return {
    user,
    isLoading: userId ? isLoading : false,
    errorMessage: userId ? errorMessage : 'Invalid user ID.',
    isUpdatingStatus,
    statusMessage,
    statusError,
    refetch,
    toggleSuspension,
  };
}
