import { useState } from 'react';
import { LogOut, Moon, Sparkles, Sun } from 'lucide-react';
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

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, clearSession } = useAuth();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!user) return null;

  const creditBalance = user.credits?.balance ?? 0;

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
          <div className="flex items-center gap-2.5 text-lg font-bold">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </span>
            <span>Qwizo</span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="primary" className="gap-1.5">
              <Sparkles className="size-3.5" strokeWidth={2} />
              {creditBalance} AI credits
            </Badge>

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

      <main className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">
            {getGreeting()}, {user.name}
          </h1>
          <p className="text-sm text-text-secondary">
            Welcome back to Qwizo. Ready to continue your learning journey?
          </p>
        </div>

        <Card className="max-w-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar alt={user.name} size="lg" />
              <div>
                <CardTitle>{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-2">
              <span>Role:</span>
              <Badge variant="neutral">{user.role}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span>Available Credits:</span>
              <Badge variant="primary">{creditBalance}</Badge>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
