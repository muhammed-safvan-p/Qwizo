import type { CreditTransaction } from '../../domain/entities/CreditTransaction';
import type {
  AdminCreditTransactionsSummaryDto,
  GetAdminCreditTransactionsInputDto,
} from '../dtos/GetAdminCreditTransactionsDto';
import type { GetCreditTransactionsInputDto } from '../dtos/GetCreditTransactionsDto';
import type { ITransactionContext } from './ITransactionManager';

export interface FindCreditTransactionsResult {
  transactions: CreditTransaction[];
  total: number;
}

export interface ICreditTransactionRepository {
  create(transaction: CreditTransaction, context?: ITransactionContext): Promise<CreditTransaction>;
  findManyByUser(filters: GetCreditTransactionsInputDto): Promise<FindCreditTransactionsResult>;
  findManyAll(filters: GetAdminCreditTransactionsInputDto): Promise<FindCreditTransactionsResult>;
  getPlatformSummary(): Promise<AdminCreditTransactionsSummaryDto>;
}
