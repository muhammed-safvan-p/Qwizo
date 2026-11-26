import { useState, type ReactNode } from 'react';
import { Bell, LogOut, Menu, Moon, PanelLeft, Sun } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { authApi } from '@/features/auth/api/authApi';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import { Avatar, Button } from '@/shared/ui';

export interface AppHeaderProps {
  profileTo: string;
  badge?: ReactNode;
  onOpenMobileMenu: () => void;
  onToggleCollapse: () => void;
}

export function AppHeader({
  profileTo,
  badge,
  onOpenMobileMenu,
  onToggleCollapse,
}: AppHeaderProps) {
  const navigate = useNavigate();
  const { user, clearSession } = useAuth();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border-default bg-bg-app px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden"
        >
          <Menu className="size-5" strokeWidth={2} />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          aria-label="Toggle sidebar"
          className="hidden lg:inline-flex"
        >
          <PanelLeft className="size-5" strokeWidth={2} />
        </Button>

        {badge}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Button variant="ghost" size="sm" aria-label="Notifications" className="relative">
          <Bell className="size-5" strokeWidth={2} />
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 size-2 rounded-pill bg-primary-500"
          />
        </Button>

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

        {user && (
          <Link
            to={profileTo}
            className="flex h-10 items-center gap-2.5 rounded-md px-2 transition-colors duration-150 ease-out hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:hover:bg-neutral-800"
          >
            <Avatar src={user.avatarUrl ?? undefined} alt={user.name} size="sm" />
            <span className="hidden max-w-36 truncate text-sm font-medium text-text-primary sm:inline">
              {user.name}
            </span>
          </Link>
        )}

        <Button
          variant="secondary"
          size="sm"
          isLoading={isLoggingOut}
          onClick={handleLogout}
          leftIcon={<LogOut className="size-4" strokeWidth={2} />}
        >
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      </div>
    </header>
  );
}
