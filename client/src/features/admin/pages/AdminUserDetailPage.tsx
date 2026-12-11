import { useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Ban,
  Calendar,
  Check,
  CheckCircle2,
  Coins,
  Copy,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { useAdminUserDetail } from '@/features/admin/hooks/useAdminUserDetail';
import { useAdminCreditTransactions } from '@/features/credits/hooks/useAdminCreditTransactions';
import type {
  CreditTransactionDirectionFilter,
  CreditTransactionStatus,
  CreditTransactionType,
} from '@/features/credits/types/credit.types';
import { useAuth } from '@/shared/hooks/useAuth';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Pagination,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type BadgeVariant,
} from '@/shared/ui';

const TYPE_LABELS: Record<CreditTransactionType, string> = {
  signup_bonus: 'Signup Bonus',
  purchase: 'Credit Purchase',
  ai_generation: 'AI Action',
  manual_adjustment: 'Adjustment',
};

const STATUS_VARIANTS: Record<CreditTransactionStatus, BadgeVariant> = {
  completed: 'success',
  pending: 'warning',
  failed: 'danger',
};

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminUserDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const {
    user,
    isLoading,
    errorMessage,
    isUpdatingStatus,
    statusMessage,
    statusError,
    refetch,
    toggleSuspension,
  } = useAdminUserDetail(userId);

  const {
    transactions,
    pagination,
    page,
    setPage,
    directionFilter,
    setDirectionFilter,
    isLoading: isTxLoading,
    errorMessage: txErrorMessage,
    refetch: refetchTx,
  } = useAdminCreditTransactions({ userId });

  const [copiedId, setCopiedId] = useState(false);

  const handleCopyId = async () => {
    if (!user) return;
    try {
      await navigator.clipboard.writeText(user.id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const isSelf = Boolean(currentUser && user && currentUser.id === user.id);

  const balance = user?.credits?.balance ?? 0;
  const reserved = user?.credits?.reserved ?? 0;
  const spendable = Math.max(0, balance - reserved);
  const lifetimeEarned = user?.credits?.lifetimeEarned ?? 0;
  const lifetimeSpent = user?.credits?.lifetimeSpent ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          to="/admin/users"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
          Back to Users
        </Link>
      </div>

      {isLoading ? (
        <Card className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Skeleton className="size-16 rounded-pill" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-6 w-44" />
                <Skeleton className="h-4 w-60" />
              </div>
            </div>
            <Skeleton className="h-9 w-36" />
          </div>
        </Card>
      ) : errorMessage || !user ? (
        <Card className="p-6">
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-sm text-red-700 dark:text-red-400">
              <AlertCircle className="size-5 shrink-0" strokeWidth={2} />
              <span>{errorMessage ?? 'User not found.'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => void refetch()}>
                Retry
              </Button>
              <Link to="/admin/users">
                <Button variant="ghost" size="sm">
                  Back to Users
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <>
          {/* Profile Header Card */}
          <Card className="p-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="flex items-start gap-4">
                <Avatar src={user.avatarUrl ?? undefined} alt={user.name} size="lg" />
                <div className="flex min-w-0 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight">{user.name}</h1>
                    <Badge variant={user.role === 'ADMIN' ? 'primary' : 'neutral'}>
                      {user.role}
                    </Badge>
                    <Badge variant={user.isSuspended ? 'danger' : 'success'}>
                      {user.isSuspended ? 'Suspended' : 'Active'}
                    </Badge>
                    <Badge variant="neutral" className="capitalize">
                      {user.authProvider === 'google' ? 'Google' : 'Email'}
                    </Badge>
                  </div>

                  <p className="text-sm text-text-secondary">{user.email}</p>

                  <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-text-muted">
                    <button
                      type="button"
                      onClick={() => void handleCopyId()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-1.5 py-0.5 font-mono transition-colors hover:bg-bg-subtle hover:text-text-primary"
                    >
                      <span>ID: {user.id}</span>
                      {copiedId ? (
                        <Check className="size-3.5 text-green-600" strokeWidth={2} />
                      ) : (
                        <Copy className="size-3.5" strokeWidth={2} />
                      )}
                    </button>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="size-3.5" strokeWidth={2} />
                      Joined {formatDate(user.createdAt)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 lg:items-end">
                <Button
                  variant={user.isSuspended ? 'primary' : 'danger'}
                  size="sm"
                  disabled={isSelf || isUpdatingStatus}
                  isLoading={isUpdatingStatus}
                  onClick={() => void toggleSuspension()}
                  leftIcon={
                    user.isSuspended ? (
                      <ShieldCheck className="size-4" strokeWidth={2} />
                    ) : (
                      <Ban className="size-4" strokeWidth={2} />
                    )
                  }
                >
                  {user.isSuspended ? 'Reactivate Account' : 'Suspend Account'}
                </Button>
                {isSelf && (
                  <span className="text-xs text-text-muted">
                    You cannot suspend your own account.
                  </span>
                )}
              </div>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-md border border-green-500/30 bg-green-50 px-3 py-2 text-sm text-green-800 dark:bg-green-950/40 dark:text-green-300"
              >
                <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
                <span>{statusMessage}</span>
              </div>
            )}

            {statusError && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-md border border-danger-500/30 bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
              >
                <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
                <span>{statusError}</span>
              </div>
            )}
          </Card>

          {/* Credit Wallet Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="flex items-center justify-between gap-4 p-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-text-secondary">Current Balance</span>
                <span className="text-2xl font-bold tracking-tight">{balance}</span>
                {reserved > 0 && (
                  <span className="text-xs text-text-muted">
                    Spendable: {spendable} · {reserved} reserved
                  </span>
                )}
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400">
                <Coins className="size-5" strokeWidth={2} />
              </div>
            </Card>

            <Card className="flex items-center justify-between gap-4 p-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-text-secondary">Lifetime Earned</span>
                <span className="text-2xl font-bold tracking-tight text-green-600 dark:text-green-400">
                  +{lifetimeEarned}
                </span>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-green-500/10 text-green-600 dark:text-green-400">
                <ArrowDownLeft className="size-5" strokeWidth={2} />
              </div>
            </Card>

            <Card className="flex items-center justify-between gap-4 p-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-text-secondary">Lifetime Spent</span>
                <span className="text-2xl font-bold tracking-tight">{lifetimeSpent}</span>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <ArrowUpRight className="size-5" strokeWidth={2} />
              </div>
            </Card>
          </div>

          {/* User Credit Transactions */}
          <Card className="overflow-hidden p-0">
            <div className="flex flex-col gap-3 border-b border-border-default p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold">Credit Transactions</h2>
                <Badge variant="neutral">{pagination.total}</Badge>
              </div>

              <div className="flex items-center gap-3">
                <select
                  aria-label="Filter user transactions by earned or expense"
                  value={directionFilter}
                  onChange={(e) =>
                    setDirectionFilter(e.target.value as CreditTransactionDirectionFilter)
                  }
                  className="h-10 rounded-md border border-border-default bg-bg-app px-3 text-sm text-text-primary focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="all">All transactions</option>
                  <option value="earned">Earned</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>

            {txErrorMessage && (
              <div
                role="alert"
                className="m-4 flex items-center justify-between gap-3 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
              >
                <span className="flex items-center gap-2">
                  <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
                  {txErrorMessage}
                </span>
                <Button variant="secondary" size="sm" onClick={() => void refetchTx()}>
                  Retry
                </Button>
              </div>
            )}

            {isTxLoading ? (
              <div className="flex flex-col gap-3 p-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center justify-between gap-4 py-2">
                    <div className="flex flex-1 flex-col gap-1.5">
                      <Skeleton className="h-3.5 w-32" />
                      <Skeleton className="h-3 w-52" />
                    </div>
                    <Skeleton className="h-4 w-14" />
                    <Skeleton className="h-6 w-20 rounded-pill" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                ))}
              </div>
            ) : transactions.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  icon={<ReceiptText className="size-6" strokeWidth={2} />}
                  title="No transactions found"
                  description={
                    directionFilter === 'all'
                      ? 'This user has no credit transactions yet.'
                      : `No ${directionFilter} transactions found for this user.`
                  }
                />
              </div>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <tr>
                      <TableHead>Activity</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Balance After</TableHead>
                      <TableHead>Date</TableHead>
                    </tr>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((tx) => {
                      const isEarned = tx.amount > 0;
                      return (
                        <TableRow key={tx.id}>
                          <TableCell>
                            <div className="flex flex-col gap-0.5">
                              <span className="text-sm font-medium text-text-primary">
                                {TYPE_LABELS[tx.type]}
                              </span>
                              <span className="text-xs text-text-secondary">{tx.description}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span
                              className={`text-sm font-semibold tabular-nums ${
                                isEarned
                                  ? 'text-green-600 dark:text-green-400'
                                  : 'text-red-600 dark:text-red-400'
                              }`}
                            >
                              {isEarned ? `+${tx.amount}` : tx.amount}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant={STATUS_VARIANTS[tx.status]} className="capitalize">
                              {tx.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm tabular-nums text-text-secondary">
                              {tx.balanceAfter !== null ? tx.balanceAfter : '—'}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="text-xs text-text-secondary">
                              {formatDate(tx.createdAt)}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                <Pagination
                  page={page}
                  totalPages={pagination.totalPages}
                  total={pagination.total}
                  onPageChange={setPage}
                  disabled={isTxLoading}
                />
              </>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
