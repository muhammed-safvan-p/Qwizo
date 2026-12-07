import { CreditCard, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router';
import { EmptyState } from '@/shared/ui';

export default function AdminCreditsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">Credit & Revenue</h1>
          <p className="text-sm text-text-secondary">
            Monitor AI credit purchases, usage, and platform revenue.
          </p>
        </div>

        <Link
          to="/admin/credits/config"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border-default bg-bg-app px-3.5 text-sm font-medium text-text-primary transition-colors duration-150 ease-out hover:bg-bg-subtle"
        >
          <SlidersHorizontal className="size-4" strokeWidth={2} />
          Credit Config
        </Link>
      </div>

      <EmptyState
        icon={<CreditCard className="size-6" strokeWidth={2} />}
        title="Credit & Revenue is coming soon"
        description="Credit purchase analytics, ledger history, and platform revenue reports will appear here."
        action={
          <Link
            to="/admin/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary-500 px-4 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-primary-600"
          >
            Back to Overview
          </Link>
        }
      />
    </div>
  );
}
