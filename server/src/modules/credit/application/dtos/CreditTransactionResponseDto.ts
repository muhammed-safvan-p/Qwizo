import type {
  CreditTransactionStatus,
  CreditTransactionType,
} from '../../domain/types/CreditTransactionTypes';

export interface CreditTransactionResponseDto {
  id: string;
  userId: string;
  paymentOrderId: string | null;
  activityKey: string | null;
  amount: number;
  status: CreditTransactionStatus;
  type: CreditTransactionType;
  description: string;
  balanceAfter: number | null;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
}
