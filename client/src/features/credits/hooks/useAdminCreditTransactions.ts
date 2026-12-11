import { useEffect, useState } from 'react';
import { adminCreditApi } from '@/features/credits/api/adminCreditApi';
import type {
  AdminCreditTransaction,
  AdminCreditTransactionsSummary,
  CreditTransactionDirectionFilter,
  CreditTransactionPagination,
} from '@/features/credits/types/credit.types';
import { ApiClientError } from '@/shared/api/apiError';

const DEFAULT_LIMIT = 10;

export interface UseAdminCreditTransactionsOptions {
  userId?: string;
}

export function useAdminCreditTransactions(options?: UseAdminCreditTransactionsOptions) {
  const userId = options?.userId;
  const [transactions, setTransactions] = useState<AdminCreditTransaction[]>([]);
  const [summary, setSummary] = useState<AdminCreditTransactionsSummary>({
    totalTransactions: 0,
    totalCreditsEarned: 0,
    totalCreditsSpent: 0,
  });
  const [pagination, setPagination] = useState<CreditTransactionPagination>({
    total: 0,
    page: 1,
    limit: DEFAULT_LIMIT,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [page, setPageState] = useState(1);
  const [directionFilter, setDirectionFilterState] =
    useState<CreditTransactionDirectionFilter>('all');
  const [reloadCount, setReloadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    adminCreditApi
      .getTransactions({
        page,
        limit: DEFAULT_LIMIT,
        ...(userId ? { userId } : {}),
        ...(directionFilter !== 'all' ? { direction: directionFilter } : {}),
      })
      .then((response) => {
        if (cancelled) return;
        setTransactions(response.data.transactions);
        setSummary(response.data.summary);
        setPagination(response.data.pagination);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiClientError) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Failed to load credit transactions.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [page, directionFilter, reloadCount, userId]);

  const setPage = (nextPage: number) => {
    setIsLoading(true);
    setPageState(nextPage);
  };

  const setDirectionFilter = (nextDirection: CreditTransactionDirectionFilter) => {
    setIsLoading(true);
    setDirectionFilterState(nextDirection);
    setPageState(1);
  };

  const refetch = () => {
    setIsLoading(true);
    setReloadCount((prev) => prev + 1);
  };

  return {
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
  };
}
