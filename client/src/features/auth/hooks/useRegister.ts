import { useState } from 'react';
import { authApi } from '@/features/auth/api/authApi';
import type { RegisterRequest, RegisterResponseData } from '@/features/auth/types/auth.types';
import { ApiClientError, type ApiFieldError } from '@/shared/api/apiError';

export interface RegistrationResult extends RegisterResponseData {
  message: string;
}

export function useRegister() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [registered, setRegistered] = useState<RegistrationResult | null>(null);

  const registerUser = async (
    payload: RegisterRequest,
    onFieldError?: (fieldError: ApiFieldError) => void,
  ): Promise<RegistrationResult | null> => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await authApi.register(payload);
      const result: RegistrationResult = {
        ...response.data,
        message: response.message,
      };
      setRegistered(result);
      return result;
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

  const reset = () => {
    setErrorMessage(null);
    setRegistered(null);
  };

  return {
    registerUser,
    isLoading,
    errorMessage,
    registered,
    reset,
  };
}
