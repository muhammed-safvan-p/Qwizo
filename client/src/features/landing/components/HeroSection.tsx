import { Flame, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';
import { HERO_BADGE } from '@/features/landing/data/landingContent';
import { Badge } from '@/shared/ui';

export function HeroSection() {
  const BadgeIcon = HERO_BADGE.icon;

  return (
    <section className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
      <Badge variant="primary" className="gap-1.5 px-3 py-1">
        <BadgeIcon className="size-3.5" strokeWidth={2} />
        <span>{HERO_BADGE.text}</span>
      </Badge>

      <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[64px] lg:leading-[1.12]">
        Learn Smarter with <span className="font-semibold text-primary-500">AI-Powered</span>{' '}
        Quizzes
      </h1>

      <p className="max-w-2xl text-base text-text-secondary sm:text-lg">
        Master any subject with personalized AI assessments. Track your progress, build streaks, and
        achieve your learning goals faster than ever.
      </p>

      <div className="pt-2">
        <Link
          to="/login"
          className="inline-flex h-[52px] items-center justify-center rounded-md bg-primary-500 px-8 text-base font-medium text-white shadow-sm transition-colors duration-150 ease-out hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-app"
        >
          Get Started
        </Link>
      </div>

      {/* Plain dashboard preview frame */}
      <div className="relative mt-6 aspect-video w-full rounded-card border border-border-default bg-bg-card shadow-lg">
        <div className="flex h-10 items-center gap-2 border-b border-border-default px-4">
          <span className="size-2.5 rounded-pill bg-neutral-300 dark:bg-neutral-700" />
          <span className="size-2.5 rounded-pill bg-neutral-300 dark:bg-neutral-700" />
          <span className="size-2.5 rounded-pill bg-neutral-300 dark:bg-neutral-700" />
        </div>
        <div className="grid h-[calc(100%-2.5rem)] place-items-center bg-bg-secondary p-6">
          <p className="text-sm font-medium text-text-muted">Qwizo Dashboard Preview</p>
        </div>

        <div className="absolute top-[16%] -left-3 hidden items-center gap-3 rounded-lg border border-border-default bg-bg-card p-4 text-left shadow-md sm:flex lg:-left-8">
          <div className="flex size-10 items-center justify-center rounded-md bg-amber-50 text-warning-500 dark:bg-amber-950/50">
            <Flame className="size-5" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">12 Day Streak</p>
            <p className="text-xs text-text-muted">Keep it up!</p>
          </div>
        </div>

        <div className="absolute -right-3 bottom-[10%] hidden items-center gap-3 rounded-lg border border-border-default bg-bg-card p-4 text-left shadow-md sm:flex lg:-right-8">
          <div className="flex size-11 items-center justify-center rounded-pill bg-green-50 text-success-500 dark:bg-green-950/50">
            <TrendingUp className="size-5" strokeWidth={2} />
          </div>
          <div>
            <p className="text-lg font-semibold text-text-primary">85%</p>
            <p className="text-xs text-text-muted">Mastery Score</p>
          </div>
        </div>
      </div>
    </section>
  );
}
