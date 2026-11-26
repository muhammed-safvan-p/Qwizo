import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/shared/ui/Button';

export interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  onPageChange: (nextPage: number) => void;
  disabled?: boolean;
}

export function Pagination({
  page,
  totalPages,
  total,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-border-default px-4 py-3 sm:flex-row">
      <p className="text-xs text-text-muted">
        Page <span className="font-medium text-text-primary">{page}</span> of{' '}
        <span className="font-medium text-text-primary">{safeTotalPages}</span> ({total} total)
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
          leftIcon={<ChevronLeft className="size-4" strokeWidth={2} />}
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || page >= safeTotalPages}
          onClick={() => onPageChange(page + 1)}
          rightIcon={<ChevronRight className="size-4" strokeWidth={2} />}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
