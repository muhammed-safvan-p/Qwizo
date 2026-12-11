import { useState } from 'react';
import { Link } from 'react-router';
import { AlertCircle, Check, Coins, Copy, Eye, RefreshCw, Search, Users } from 'lucide-react';
import { useAdminUsers, type StatusFilter } from '@/features/admin/hooks/useAdminUsers';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Pagination,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui';

function formatShortId(id: string): string {
  if (id.length <= 12) return id;
  return `${id.slice(0, 6)}...${id.slice(-4)}`;
}

export default function AdminUsersPage() {
  const {
    users,
    pagination,
    page,
    setPage,
    searchInput,
    setSearchInput,
    statusFilter,
    setStatusFilter,
    isLoading,
    errorMessage,
    refetch,
  } = useAdminUsers();

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-bold tracking-tight">Users & Accounts</h1>
            <Badge variant="neutral">{pagination.total}</Badge>
          </div>
          <p className="text-sm text-text-secondary">
            View and manage registered learners and administrator accounts.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => void refetch()}
          disabled={isLoading}
          leftIcon={<RefreshCw className="size-4" strokeWidth={2} />}
        >
          Refresh
        </Button>
      </div>

      <Card className="overflow-hidden p-0">
        {/* Filters bar */}
        <div className="flex flex-col gap-3 border-b border-border-default p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by name or email..."
              aria-label="Search users"
              leftIcon={<Search className="size-4" strokeWidth={2} />}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="h-11 rounded-md border border-border-default bg-bg-app px-3 text-sm text-text-primary focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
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
              <div key={index} className="flex items-center gap-4 py-2">
                <Skeleton className="size-9 rounded-pill" />
                <div className="flex flex-1 flex-col gap-1.5">
                  <Skeleton className="h-3.5 w-40" />
                  <Skeleton className="h-3 w-56" />
                </div>
                <Skeleton className="h-6 w-20 rounded-pill" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : users.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<Users className="size-6" strokeWidth={2} />}
              title="No users found"
              description="Try adjusting your search or filter criteria."
            />
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <tr>
                  <TableHead>User</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </tr>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar src={user.avatarUrl ?? undefined} alt={user.name} size="sm" />
                        <div className="flex min-w-0 flex-col">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-medium text-text-primary">
                              {user.name}
                            </span>
                            {user.role === 'ADMIN' && <Badge variant="primary">Admin</Badge>}
                          </div>
                          <span className="truncate text-xs text-text-muted">{user.email}</span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <button
                        type="button"
                        onClick={() => void handleCopyId(user.id)}
                        title={`Copy ID: ${user.id}`}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-1.5 py-1 font-mono text-xs text-text-secondary transition-colors duration-150 hover:bg-neutral-100 hover:text-text-primary dark:hover:bg-neutral-800"
                      >
                        <span>{formatShortId(user.id)}</span>
                        {copiedId === user.id ? (
                          <Check className="size-3.5 text-success-500" strokeWidth={2} />
                        ) : (
                          <Copy className="size-3.5" strokeWidth={2} />
                        )}
                      </button>
                    </TableCell>

                    <TableCell>
                      <Badge variant={user.isSuspended ? 'danger' : 'success'}>
                        {user.isSuspended ? 'Suspended' : 'Active'}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                        <Coins className="size-4 text-text-muted" strokeWidth={2} />
                        {user.credits?.balance ?? 0}
                      </span>
                    </TableCell>

                    <TableCell className="text-right">
                      <Link to={`/admin/users/${user.id}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`View ${user.name}`}
                          leftIcon={<Eye className="size-4" strokeWidth={2} />}
                        >
                          View
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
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
