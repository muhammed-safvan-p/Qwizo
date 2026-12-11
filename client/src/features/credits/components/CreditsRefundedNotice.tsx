import { RotateCcw, X } from 'lucide-react';

export interface CreditsRefundedNoticeProps {
  refundedCredits: number;
  reason?: string;
  onDismiss?: () => void;
}

export function CreditsRefundedNotice({
  refundedCredits,
  reason,
  onDismiss,
}: CreditsRefundedNoticeProps) {
  return (
    <div
      role="status"
      className="flex items-center justify-between gap-3 rounded-lg border border-blue-500/30 bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:bg-blue-950/40 dark:text-blue-200"
    >
      <div className="flex items-start gap-2.5">
        <RotateCcw
          className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400"
          strokeWidth={2}
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold">
            Credits Refunded (+{refundedCredits} {refundedCredits === 1 ? 'credit' : 'credits'})
          </span>
          <span className="text-xs opacity-90">
            {reason ??
              'The AI operation could not be completed, so your reserved credits were returned.'}
          </span>
        </div>
      </div>

      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss refund notice"
          onClick={onDismiss}
          className="rounded-md p-1 text-blue-700 transition-colors hover:bg-blue-500/15 dark:text-blue-300"
        >
          <X className="size-4" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
