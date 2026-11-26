import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router';
import { useTheme } from '@/shared/hooks/useTheme';
import { Button } from '@/shared/ui';

export function LandingNavbar() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-border-default bg-bg-app/95 backdrop-blur-xs">
      <nav
        className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-text-primary"
          >
            <span className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </span>
            <span>Qwizo</span>
          </Link>

          <div className="hidden items-center gap-6 sm:flex">
            <a
              href="#features"
              className="text-sm font-medium text-text-secondary transition-colors duration-150 ease-out hover:text-primary-500"
            >
              Features
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-text-secondary transition-colors duration-150 ease-out hover:text-primary-500"
            >
              Testimonials
            </a>
          </div>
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

          <Link
            to="/login"
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary-500 px-4 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-app"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
