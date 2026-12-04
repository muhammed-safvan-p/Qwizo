import { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router';
import { authApi } from '@/features/auth/api/authApi';
import { getHomeRouteForRole } from '@/features/auth/utils/getHomeRouteForRole';
import { ApiClientError } from '@/shared/api/apiError';
import { useAuth } from '@/shared/hooks/useAuth';

export function useGoogleAuth() {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);

  const googleLogin = useGoogleLogin({
    flow: 'auth-code',
    onSuccess: async ({ code }) => {
      setIsGoogleLoading(true);
      setGoogleError(null);

      try {
        const response = await authApi.googleAuth(code);
        setSession({
          accessToken: response.data.accessToken,
          user: response.data.user,
        });
        navigate(getHomeRouteForRole(response.data.user.role), { replace: true });
      } catch (error) {
        if (error instanceof ApiClientError) {
          setGoogleError(error.message);
        } else {
          setGoogleError('Google sign-in failed. Please try again.');
        }
      } finally {
        setIsGoogleLoading(false);
      }
    },
    onError: () => {
      setGoogleError('Google sign-in was cancelled or failed. Please try again.');
    },
  });

  const triggerGoogleAuth = () => {
    setGoogleError(null);
    googleLogin();
  };

  return {
    triggerGoogleAuth,
    isGoogleLoading,
    googleError,
    clearGoogleError: () => setGoogleError(null),
  };
}
