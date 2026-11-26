import { useState } from 'react';
import { authApi } from '@/features/auth/api/authApi';
import type { VerifyOtpRequest } from '@/features/auth/types/auth.types';
import { clearPendingOtpSession } from '@/features/auth/utils/otpSessionStorage';
import { ApiClientError } from '@/shared/api/apiError';
import { useAuth } from '@/shared/hooks/useAuth';

export function useVerifyOtp() {
  const { setSession } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const verifyOtp = async (payload: VerifyOtpRequest): Promise<boolean> => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await authApi.verifyOtp(payload);
      setSession({
        accessToken: response.data.accessToken,
        user: response.data.user,
      });
      clearPendingOtpSession();
      return true;
    } catch (error) {
      if (error instanceof ApiClientError) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('An unexpected error occurred. Please try again.');
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    verifyOtp,
    isLoading,
    errorMessage,
    clearError: () => setErrorMessage(null),
  };
}
