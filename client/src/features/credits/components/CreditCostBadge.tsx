import { Coins } from 'lucide-react';
import { Badge } from '@/shared/ui';

export interface CreditCostBadgeProps {
  cost: number;
  className?: string;
}

export function CreditCostBadge({ cost, className }: CreditCostBadgeProps) {
  return (
    <Badge variant="primary" className={className ? `gap-1 ${className}` : 'gap-1'}>
      <Coins className="size-3" strokeWidth={2} />
      {cost} {cost === 1 ? 'credit' : 'credits'}
    </Badge>
  );
}
