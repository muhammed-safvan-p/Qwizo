import { Moon, Sun } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { AuthBrandPanel } from '@/features/auth/components/AuthBrandPanel';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { SignupForm } from '@/features/auth/components/SignupForm';
import { useTheme } from '@/shared/hooks/useTheme';
import { Button, Card } from '@/shared/ui';
import { cn } from '@/shared/utils/cn';

export type AuthMode = 'login' | 'signup';

interface AuthPageProps {
  defaultMode?: AuthMode;
}

export default function AuthPage({ defaultMode = 'login' }: AuthPageProps) {
  const navigate = useNavigate();
  const { resolvedTheme, toggleTheme } = useTheme();
  const mode = defaultMode;

  const switchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) return;
    navigate(nextMode === 'login' ? '/login' : '/signup');
  };

  return (
    <div className="grid min-h-screen bg-bg-app text-text-primary lg:grid-cols-2">
      <AuthBrandPanel />

      <main className="flex flex-col justify-between px-4 py-6 sm:px-8 lg:px-12">
        {/* Mobile header */}
        <div className="flex items-center justify-between lg:hidden">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-text-primary">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </span>
            <span>Qwizo</span>
          </Link>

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
        </div>

        <div className="mx-auto my-auto w-full max-w-[440px] py-8">
          <Card>
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="mb-6 grid grid-cols-2 rounded-md bg-bg-secondary p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={cn(
                  'h-9 cursor-pointer rounded-sm text-sm font-medium transition-colors duration-150 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  mode === 'login'
                    ? 'bg-bg-card text-primary-500 shadow-sm'
                    : 'text-text-muted hover:text-text-primary',
                )}
              >
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => switchMode('signup')}
                className={cn(
                  'h-9 cursor-pointer rounded-sm text-sm font-medium transition-colors duration-150 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  mode === 'signup'
                    ? 'bg-bg-card text-primary-500 shadow-sm'
                    : 'text-text-muted hover:text-text-primary',
                )}
              >
                Sign Up
              </button>
            </div>

            {mode === 'login' ? (
              <LoginForm />
            ) : (
              <SignupForm onSwitchToLogin={() => switchMode('login')} />
            )}
          </Card>
        </div>

        <footer className="mx-auto flex w-full max-w-[440px] items-center justify-between text-xs text-text-muted">
          <span>© 2026 Qwizo</span>
          <div className="flex gap-4">
            <a href="#help" className="hover:text-text-primary">
              Help
            </a>
            <a href="#privacy" className="hover:text-text-primary">
              Privacy
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
