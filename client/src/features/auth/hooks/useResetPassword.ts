import { useEffect, useState } from 'react';
import { authApi } from '@/features/auth/api/authApi';
import type { ResetPasswordRequest } from '@/features/auth/types/auth.types';
import { ApiClientError, type ApiFieldError } from '@/shared/api/apiError';

export function useResetPassword(token: string) {
  const [isVerifying, setIsVerifying] = useState(() => Boolean(token));
  const [isTokenValid, setIsTokenValid] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(() =>
    token ? null : 'Reset token is missing from the URL.',
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    authApi
      .verifyResetToken(token)
      .then((response) => {
        if (cancelled) return;
        setIsTokenValid(response.data.valid);
        setVerifyError(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setIsTokenValid(false);
        if (error instanceof ApiClientError) {
          setVerifyError(error.message);
        } else {
          setVerifyError('Invalid or expired password reset link.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsVerifying(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const submitReset = async (
    payload: Omit<ResetPasswordRequest, 'token'>,
    onFieldError?: (fieldError: ApiFieldError) => void,
  ): Promise<string | null> => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await authApi.resetPassword({
        token,
        newPassword: payload.newPassword,
        confirmPassword: payload.confirmPassword,
      });
      return response.message || 'Your password has been reset successfully.';
    } catch (error) {
      if (error instanceof ApiClientError) {
        setSubmitError(error.message);
        error.details?.forEach((detail) => onFieldError?.(detail));
      } else {
        setSubmitError('Failed to reset password. Please try again.');
      }
      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isVerifying,
    isTokenValid,
    verifyError,
    submitReset,
    isSubmitting,
    submitError,
    clearSubmitError: () => setSubmitError(null),
  };
}
