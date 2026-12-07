import type { UserCreditSummary } from '../../../authentication/application/ports/IUserCreditStore';
import type { CreditTransaction } from '../../domain/entities/CreditTransaction';
import type {
  CreditTransactionStatus,
  CreditTransactionType,
} from '../../domain/types/CreditTransactionTypes';
import type {
  CreditTransactionDirection,
  CreditTransactionPaginationDto,
} from './GetCreditTransactionsDto';

export interface GetAdminCreditTransactionsInputDto {
  page: number;
  limit: number;
  userId?: string;
  type?: CreditTransactionType;
  status?: CreditTransactionStatus;
  direction?: CreditTransactionDirection;
}

export interface AdminCreditTransactionItem {
  transaction: CreditTransaction;
  user: UserCreditSummary | null;
}

export interface AdminCreditTransactionsSummaryDto {
  totalTransactions: number;
  totalCreditsEarned: number;
  totalCreditsSpent: number;
}

export interface GetAdminCreditTransactionsOutputDto {
  transactions: AdminCreditTransactionItem[];
  summary: AdminCreditTransactionsSummaryDto;
  pagination: CreditTransactionPaginationDto;
}
