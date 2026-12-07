import { AlertCircle, CheckCircle2 } from 'lucide-react';

export interface SectionFeedbackBannerProps {
  errorMessage: string | null;
  successMessage: string | null;
}

export function SectionFeedbackBanner({
  errorMessage,
  successMessage,
}: SectionFeedbackBannerProps) {
  if (!errorMessage && !successMessage) return null;

  if (errorMessage) {
    return (
      <div
        role="alert"
        className="flex items-center gap-2 rounded-md border border-danger-500/30 bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
      >
        <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
        <span>{errorMessage}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
    >
      <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
      <span>{successMessage}</span>
    </div>
  );
}
