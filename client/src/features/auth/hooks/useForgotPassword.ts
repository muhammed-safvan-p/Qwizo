import { useState } from 'react';
import { authApi } from '@/features/auth/api/authApi';
import { ApiClientError } from '@/shared/api/apiError';

export function useForgotPassword() {
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const sendResetLink = async (email: string): Promise<boolean> => {
    setIsSending(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await authApi.forgotPassword({ email });
      setSuccessMessage(
        response.message ||
          'If an account with that email exists, a password reset link has been sent.',
      );
      return true;
    } catch (error) {
      if (error instanceof ApiClientError) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Failed to send reset link. Please try again.');
      }
      return false;
    } finally {
      setIsSending(false);
    }
  };

  return {
    sendResetLink,
    isSending,
    errorMessage,
    successMessage,
    clearFeedback: () => {
      setErrorMessage(null);
      setSuccessMessage(null);
    },
  };
}
