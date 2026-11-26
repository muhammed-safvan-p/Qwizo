import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AuthContext, type AuthSession } from '@/app/providers/auth-context';
import { authApi } from '@/features/auth/api/authApi';
import type { AuthUser } from '@/features/auth/types/auth.types';
import { setAccessToken } from '@/shared/api/tokenStore';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setTokenState] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const setSession = useCallback((session: AuthSession) => {
    setAccessToken(session.accessToken);
    setTokenState(session.accessToken);
    setUser(session.user);
  }, []);

  const updateUser = useCallback((nextUser: AuthUser) => {
    setUser(nextUser);
  }, []);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setTokenState(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;

    async function bootstrapSession() {
      try {
        const token = await authApi.refresh();
        if (!token || !active) {
          if (active) clearSession();
          return;
        }

        const meResponse = await authApi.getCurrentUser();
        if (active) {
          setSession({
            accessToken: token,
            user: meResponse.data.user,
          });
        }
      } catch {
        if (active) {
          clearSession();
        }
      } finally {
        if (active) {
          setIsInitializing(false);
        }
      }
    }

    void bootstrapSession();

    return () => {
      active = false;
    };
  }, [clearSession, setSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(accessToken && user),
        isInitializing,
        setSession,
        updateUser,
        clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
