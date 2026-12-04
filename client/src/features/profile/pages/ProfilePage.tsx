import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router';
import { authApi } from '@/features/auth/api/authApi';
import { ChangePasswordSection } from '@/features/profile/components/ChangePasswordSection';
import { ProfileDetailsSection } from '@/features/profile/components/ProfileDetailsSection';
import { useProfile } from '@/features/profile/hooks/useProfile';
import { useAuth } from '@/shared/hooks/useAuth';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { clearSession } = useAuth();
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (!isLogoutConfirmOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isLoggingOut) {
        setIsLogoutConfirmOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLogoutConfirmOpen, isLoggingOut]);

  const {
    profile,
    isLoading,
    loadError,
    refetch,
    saveProfile,
    isUpdating,
    updateError,
    updateSuccess,
    clearUpdateFeedback,
  } = useProfile();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authApi.logout();
    } catch {
      // Clear local session even if server logout fails
    } finally {
      clearSession();
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
          <p className="text-sm text-text-secondary">
            View and update your personal details, or change your password.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsLogoutConfirmOpen(true)}
          leftIcon={<LogOut className="size-4" strokeWidth={2} />}
        >
          Sign out
        </Button>
      </div>

      <ProfileDetailsSection
        profile={profile}
        isLoading={isLoading}
        loadError={loadError}
        onRetry={refetch}
        onSave={saveProfile}
        isUpdating={isUpdating}
        updateError={updateError}
        updateSuccess={updateSuccess}
        onClearFeedback={clearUpdateFeedback}
      />

      <ChangePasswordSection authProvider={profile?.authProvider} />

      {isLogoutConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          onClick={() => {
            if (!isLoggingOut) setIsLogoutConfirmOpen(false);
          }}
        >
          <Card className="w-full max-w-md shadow-xl" onClick={(event) => event.stopPropagation()}>
            <CardHeader>
              <CardTitle id="logout-confirm-title">Sign out of Qwizo?</CardTitle>
              <CardDescription>
                You will need to sign in again to access your dashboard and profile.
              </CardDescription>
            </CardHeader>
            <CardContent />
            <CardFooter className="flex justify-end gap-3 border-t border-border-default pt-4">
              <Button
                type="button"
                variant="secondary"
                disabled={isLoggingOut}
                onClick={() => setIsLogoutConfirmOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="danger"
                isLoading={isLoggingOut}
                onClick={handleLogout}
                leftIcon={<LogOut className="size-4" strokeWidth={2} />}
              >
                Sign out
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}
