import type { FeatureItem } from '@/features/landing/data/landingContent';
import { Card } from '@/shared/ui';

export function FeatureCard({ icon: Icon, title, copy }: FeatureItem) {
  return (
    <Card className="flex h-full flex-col items-start gap-4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
        <Icon className="size-5" strokeWidth={2} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold text-text-primary">{title}</h3>
        {copy && <p className="text-sm text-text-secondary">{copy}</p>}
      </div>
    </Card>
  );
}
