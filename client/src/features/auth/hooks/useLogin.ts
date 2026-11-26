import { useState } from 'react';
import { authApi } from '@/features/auth/api/authApi';
import type { AuthUser, LoginRequest } from '@/features/auth/types/auth.types';
import { ApiClientError, type ApiFieldError } from '@/shared/api/apiError';
import { useAuth } from '@/shared/hooks/useAuth';

export function useLogin() {
  const { setSession } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loginUser = async (
    payload: LoginRequest,
    onFieldError?: (fieldError: ApiFieldError) => void,
  ): Promise<AuthUser | null> => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await authApi.login(payload);
      setSession({
        accessToken: response.data.accessToken,
        user: response.data.user,
      });
      return response.data.user;
    } catch (error) {
      if (error instanceof ApiClientError) {
        setErrorMessage(error.message);
        error.details?.forEach((detail) => onFieldError?.(detail));
      } else {
        setErrorMessage('An unexpected error occurred. Please try again.');
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    loginUser,
    isLoading,
    errorMessage,
    clearError: () => setErrorMessage(null),
  };
}
