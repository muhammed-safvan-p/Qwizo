import type { ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router';
import { AuthBrandPanel } from '@/features/auth/components/AuthBrandPanel';
import { useTheme } from '@/shared/hooks/useTheme';
import { Button, Card } from '@/shared/ui';

export function AuthLayout({ children }: { children: ReactNode }) {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <div className="grid min-h-screen bg-bg-app text-text-primary lg:grid-cols-2">
      <AuthBrandPanel />

      <main className="flex flex-col justify-between px-4 py-6 sm:px-8 lg:px-12">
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
          <Card>{children}</Card>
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
