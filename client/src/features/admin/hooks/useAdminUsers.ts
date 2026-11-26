import { useEffect, useState } from 'react';
import { adminApi } from '@/features/admin/api/adminApi';
import type { AdminUser, PaginationMeta } from '@/features/admin/types/admin.types';
import { ApiClientError } from '@/shared/api/apiError';

export type StatusFilter = 'all' | 'active' | 'suspended';

const DEFAULT_LIMIT = 10;

export function useAdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    limit: DEFAULT_LIMIT,
    totalPages: 1,
  });
  const [page, setPageState] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [reloadCount, setReloadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === debouncedSearch) return;

    const timer = window.setTimeout(() => {
      setIsLoading(true);
      setDebouncedSearch(trimmed);
      setPageState(1);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [searchInput, debouncedSearch]);

  useEffect(() => {
    let cancelled = false;

    adminApi
      .getUsers({
        page,
        limit: DEFAULT_LIMIT,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
        ...(statusFilter !== 'all' ? { isSuspended: statusFilter === 'suspended' } : {}),
      })
      .then((response) => {
        if (cancelled) return;
        setUsers(response.data.users);
        setPagination(response.data.pagination);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiClientError) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Failed to load users.');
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
  }, [page, debouncedSearch, statusFilter, reloadCount]);

  const setPage = (nextPage: number) => {
    setIsLoading(true);
    setPageState(nextPage);
  };

  const handleStatusChange = (nextStatus: StatusFilter) => {
    setIsLoading(true);
    setStatusFilter(nextStatus);
    setPageState(1);
  };

  const refetch = () => {
    setIsLoading(true);
    setReloadCount((prev) => prev + 1);
  };

  return {
    users,
    pagination,
    page,
    setPage,
    searchInput,
    setSearchInput,
    statusFilter,
    setStatusFilter: handleStatusChange,
    isLoading,
    errorMessage,
    refetch,
  };
}
