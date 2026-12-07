import type { CreditTransaction } from '../../domain/entities/CreditTransaction';
import type {
  CreditTransactionStatus,
  CreditTransactionType,
} from '../../domain/types/CreditTransactionTypes';

export type CreditTransactionDirection = 'earned' | 'expense';

export interface GetCreditTransactionsInputDto {
  userId: string;
  page: number;
  limit: number;
  type?: CreditTransactionType;
  status?: CreditTransactionStatus;
  direction?: CreditTransactionDirection;
}

export interface CreditTransactionPaginationDto {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetCreditTransactionsOutputDto {
  transactions: CreditTransaction[];
  pagination: CreditTransactionPaginationDto;
}
