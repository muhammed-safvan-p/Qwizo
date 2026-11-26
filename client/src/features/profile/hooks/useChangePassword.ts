import { useState } from 'react';
import { profileApi } from '@/features/profile/api/profileApi';
import type { ChangePasswordRequest } from '@/features/profile/types/profile.types';
import { ApiClientError, type ApiFieldError } from '@/shared/api/apiError';

export function useChangePassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const changePassword = async (
    payload: ChangePasswordRequest,
    onFieldError?: (fieldError: ApiFieldError) => void,
  ): Promise<boolean> => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await profileApi.changePassword(payload);
      setSuccessMessage(response.message || 'Password updated successfully.');
      return true;
    } catch (error) {
      if (error instanceof ApiClientError) {
        setErrorMessage(error.message);
        error.details?.forEach((detail) => onFieldError?.(detail));
      } else {
        setErrorMessage('Failed to update password. Please try again.');
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    changePassword,
    isLoading,
    errorMessage,
    successMessage,
    clearFeedback: () => {
      setErrorMessage(null);
      setSuccessMessage(null);
    },
  };
}
