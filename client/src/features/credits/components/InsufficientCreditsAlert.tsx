import { Link } from 'react-router';
import { AlertCircle, Sparkles } from 'lucide-react';
import { Button } from '@/shared/ui';

export interface InsufficientCreditsAlertProps {
  requiredCredits?: number;
  availableCredits?: number;
  message?: string;
}

export function InsufficientCreditsAlert({
  requiredCredits,
  availableCredits,
  message,
}: InsufficientCreditsAlertProps) {
  const defaultMessage =
    requiredCredits !== undefined && availableCredits !== undefined
      ? `You need ${requiredCredits} credits for this action, but you only have ${availableCredits} spendable credits.`
      : 'You do not have enough credits to complete this action.';

  return (
    <div
      role="alert"
      className="flex flex-col justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center dark:bg-amber-950/40 dark:text-amber-200"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle
          className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
          strokeWidth={2}
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold">Insufficient credits</span>
          <span className="text-xs opacity-90">{message ?? defaultMessage}</span>
        </div>
      </div>

      <Link to="/credits/buy" className="shrink-0">
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Sparkles className="size-3.5" strokeWidth={2} />}
        >
          Buy Credits
        </Button>
      </Link>
    </div>
  );
}
