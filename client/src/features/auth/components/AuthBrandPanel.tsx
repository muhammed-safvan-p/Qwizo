import { CheckCircle2, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router';
import { useTheme } from '@/shared/hooks/useTheme';
import { Button } from '@/shared/ui';

const TRUST_ITEMS = ['AI-Powered Learning', 'Secure Authentication', 'Trusted by Organizations'];

export function AuthBrandPanel() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <aside className="hidden flex-col justify-between border-r border-border-default bg-bg-secondary p-10 lg:flex xl:p-12">
      <div className="flex flex-col gap-10">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-text-primary"
          >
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

        <div className="flex max-w-md flex-col gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-text-primary">
            Learn Smarter with AI
          </h1>
          <p className="text-base text-text-secondary">
            Join thousands of learners and organizations using AI-powered quizzes, analytics, and
            intelligent assessments to master any subject.
          </p>
        </div>

        <div className="aspect-[16/10] w-full max-w-lg overflow-hidden rounded-card border border-border-default bg-bg-card shadow-md">
          <div className="flex h-9 items-center gap-1.5 border-b border-border-default px-4">
            <span className="size-2.5 rounded-pill bg-neutral-300 dark:bg-neutral-700" />
            <span className="size-2.5 rounded-pill bg-neutral-300 dark:bg-neutral-700" />
            <span className="size-2.5 rounded-pill bg-neutral-300 dark:bg-neutral-700" />
          </div>
          <div className="grid h-[calc(100%-2.25rem)] place-items-center bg-bg-app p-6">
            <p className="text-sm font-medium text-text-muted">Qwizo Workspace Preview</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
        {TRUST_ITEMS.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 text-xs font-medium text-text-secondary"
          >
            <CheckCircle2 className="size-4 text-primary-500" strokeWidth={2} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
