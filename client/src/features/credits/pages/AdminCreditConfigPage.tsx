import { AlertCircle, ArrowLeft, Gift, Package, RefreshCw, Scale } from 'lucide-react';
import { Link } from 'react-router';
import { CreditPacksSection } from '@/features/credits/components/CreditPacksSection';
import { CreditRulesSection } from '@/features/credits/components/CreditRulesSection';
import { SignupBonusSection } from '@/features/credits/components/SignupBonusSection';
import { useAdminCreditConfig } from '@/features/credits/hooks/useAdminCreditConfig';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Skeleton } from '@/shared/ui';

function formatUpdatedAt(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function AdminCreditConfigPage() {
  const {
    creditConfig,
    isLoading,
    errorMessage,
    refetch,
    sectionStates,
    clearSectionFeedback,
    updateSignupBonus,
    updateCreditPacks,
    updateCreditRules,
  } = useAdminCreditConfig();

  const creditPacks = creditConfig?.creditPacks ?? [];
  const activePacksCount = creditPacks.filter((pack) => pack.isActive).length;
  const creditRules = creditConfig?.creditRules ?? {};
  const creditRulesCount = Object.keys(creditRules).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          <Link
            to="/admin/credits"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="size-4" strokeWidth={2} />
            Back to Credit & Revenue
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-bold tracking-tight">Credit Configuration</h1>
            {creditConfig && (
              <Badge variant="neutral">Updated {formatUpdatedAt(creditConfig.updatedAt)}</Badge>
            )}
          </div>
          <p className="text-sm text-text-secondary">
            Manage signup bonus credits, purchasable credit packs, and action credit rules.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => refetch()}
          disabled={isLoading}
          leftIcon={<RefreshCw className="size-4" strokeWidth={2} />}
        >
          Refresh
        </Button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
            {errorMessage}
          </span>
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Signup Bonus</CardTitle>
            <Gift className="size-4 text-primary-500" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold">{creditConfig?.signupBonusCredits ?? 0}</span>
                <span className="text-xs text-text-secondary">credits</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Credit Packs</CardTitle>
            <Package className="size-4 text-primary-500" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-28" />
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold">{activePacksCount}</span>
                <span className="text-xs text-text-secondary">
                  active / {creditPacks.length} total
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Credit Rules</CardTitle>
            <Scale className="size-4 text-primary-500" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold">{creditRulesCount}</span>
                <span className="text-xs text-text-secondary">configured rules</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <SignupBonusSection
        signupBonusCredits={creditConfig?.signupBonusCredits ?? 0}
        isLoading={isLoading}
        mutationState={sectionStates.signupBonus}
        onClearFeedback={() => clearSectionFeedback('signupBonus')}
        onSave={updateSignupBonus}
      />

      <CreditPacksSection
        creditPacks={creditPacks}
        isLoading={isLoading}
        mutationState={sectionStates.creditPacks}
        onClearFeedback={() => clearSectionFeedback('creditPacks')}
        onSave={updateCreditPacks}
      />

      <CreditRulesSection
        creditRules={creditRules}
        isLoading={isLoading}
        mutationState={sectionStates.creditRules}
        onClearFeedback={() => clearSectionFeedback('creditRules')}
        onSave={updateCreditRules}
      />
    </div>
  );
}
