import { Link } from 'react-router';
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  Coins,
  ReceiptText,
  SlidersHorizontal,
} from 'lucide-react';
import { useAdminCreditTransactions } from '@/features/credits/hooks/useAdminCreditTransactions';
import type {
  CreditTransactionDirectionFilter,
  CreditTransactionStatus,
  CreditTransactionType,
} from '@/features/credits/types/credit.types';
import {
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

function formatTransactionDate(dateString: string): string {
  return new Date(dateString).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminCreditsPage() {
  const {
    transactions,
    summary,
    pagination,
    page,
    setPage,
    directionFilter,
    setDirectionFilter,
    isLoading,
    errorMessage,
    refetch,
  } = useAdminCreditTransactions();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">Credit & Revenue</h1>
          <p className="text-sm text-text-secondary">
            Monitor AI credit purchases, bonuses, and usage across all users.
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

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="flex items-center justify-between gap-4 p-5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-text-secondary">Total Transactions</span>
            <span className="text-2xl font-bold tracking-tight">
              {summary.totalTransactions.toLocaleString()}
            </span>
          </div>
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400">
            <Coins className="size-5" strokeWidth={2} />
          </div>
        </Card>

        <Card className="flex items-center justify-between gap-4 p-5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-text-secondary">Total Credits Issued</span>
            <span className="text-2xl font-bold tracking-tight text-green-600 dark:text-green-400">
              +{summary.totalCreditsEarned.toLocaleString()}
            </span>
          </div>
          <div className="flex size-10 items-center justify-center rounded-lg bg-green-500/10 text-green-600 dark:text-green-400">
            <ArrowDownLeft className="size-5" strokeWidth={2} />
          </div>
        </Card>

        <Card className="flex items-center justify-between gap-4 p-5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-text-secondary">Total Credits Spent</span>
            <span className="text-2xl font-bold tracking-tight">
              {summary.totalCreditsSpent.toLocaleString()}
            </span>
          </div>
          <div className="flex size-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <ArrowUpRight className="size-5" strokeWidth={2} />
          </div>
        </Card>
      </div>

      {/* Recent Transactions Table */}
      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-3 border-b border-border-default p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold">Recent Transactions</h2>
            <Badge variant="neutral">{pagination.total}</Badge>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Filter transactions by earned or expense"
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

        {errorMessage && (
          <div
            role="alert"
            className="m-4 flex items-center justify-between gap-3 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
              {errorMessage}
            </span>
            <Button variant="secondary" size="sm" onClick={() => void refetch()}>
              Retry
            </Button>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col gap-3 p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between gap-4 py-2">
                <div className="flex flex-1 flex-col gap-1.5">
                  <Skeleton className="h-3.5 w-36" />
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
                  ? 'Platform credit earnings and AI usage activity will appear here.'
                  : `No ${directionFilter} transactions found.`
              }
            />
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <tr>
                  <TableHead>User</TableHead>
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
                            {tx.user?.name ?? 'Unknown User'}
                          </span>
                          <span className="text-xs text-text-secondary">
                            {tx.user?.email ?? tx.userId}
                          </span>
                        </div>
                      </TableCell>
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
                          {formatTransactionDate(tx.createdAt)}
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
              disabled={isLoading}
            />
          </>
        )}
      </Card>
    </div>
  );
}
