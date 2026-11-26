import { Layers } from 'lucide-react';
import { Link } from 'react-router';
import { EmptyState } from '@/shared/ui';

export interface WorkspacePlaceholderPageProps {
  title: string;
  description: string;
  backTo?: string;
  backLabel?: string;
}

export default function WorkspacePlaceholderPage({
  title,
  description,
  backTo = '/dashboard',
  backLabel = 'Back to Dashboard',
}: WorkspacePlaceholderPageProps) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

      <EmptyState
        icon={<Layers className="size-6" strokeWidth={2} />}
        title={`${title} is coming soon`}
        description={description}
        action={
          <Link
            to={backTo}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary-500 px-4 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-primary-600"
          >
            {backLabel}
          </Link>
        }
      />
    </div>
  );
}
