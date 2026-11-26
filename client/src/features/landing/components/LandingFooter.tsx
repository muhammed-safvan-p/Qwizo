import { Globe, MessageSquare } from 'lucide-react';

export function LandingFooter() {
  return (
    <footer className="border-t border-border-default bg-bg-app px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2.5 text-xl font-bold text-text-primary">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </span>
            <span>Qwizo</span>
          </div>
          <p className="max-w-xs text-sm text-text-secondary">
            The next-generation AI assessment platform for schools, universities, and individual
            learners.
          </p>
          <div className="flex gap-4 text-text-muted">
            <a
              href="#top"
              aria-label="Website"
              className="transition-colors duration-150 ease-out hover:text-primary-500"
            >
              <Globe className="size-5" strokeWidth={2} />
            </a>
            <a
              href="#top"
              aria-label="Community"
              className="transition-colors duration-150 ease-out hover:text-primary-500"
            >
              <MessageSquare className="size-5" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border-default pt-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Qwizo. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#top"
              className="transition-colors duration-150 ease-out hover:text-text-primary"
            >
              System Status
            </a>
            <a
              href="#top"
              className="transition-colors duration-150 ease-out hover:text-text-primary"
            >
              Trust Center
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
