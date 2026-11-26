import { useState } from 'react';
import { LogOut, Moon, Shield, Sun, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { authApi } from '@/features/auth/api/authApi';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, clearSession } = useAuth();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!user) return null;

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
    <div className="min-h-screen bg-bg-secondary text-text-primary">
      <header className="h-16 border-b border-border-default bg-bg-app">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </span>
            <span className="text-lg font-bold">Qwizo</span>
            <Badge variant="primary" className="gap-1">
              <Shield className="size-3" strokeWidth={2} />
              Admin
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="size-4" strokeWidth={2} />
              ) : (
                <Moon className="size-4" strokeWidth={2} />
              )}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              isLoading={isLoggingOut}
              onClick={handleLogout}
              leftIcon={<LogOut className="size-4" strokeWidth={2} />}
            >
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-text-secondary">
            Manage platform users, quizzes, and system settings.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar alt={user.name} size="lg" />
                <div>
                  <CardTitle>{user.name}</CardTitle>
                  <CardDescription>{user.email}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-text-secondary">
              <span>Role:</span>
              <Badge variant="primary">{user.role}</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <span className="flex size-10 items-center justify-center rounded-md bg-primary-50 text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
                  <Users className="size-5" strokeWidth={2} />
                </span>
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Ready to connect to GET /api/admin/users</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-text-muted">
              View, search, and manage learner accounts from this panel.
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
