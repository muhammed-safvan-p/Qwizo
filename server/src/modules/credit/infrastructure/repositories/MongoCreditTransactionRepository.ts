import type {
  AdminCreditTransactionsSummaryDto,
  GetAdminCreditTransactionsInputDto,
} from '../../application/dtos/GetAdminCreditTransactionsDto';
import type { GetCreditTransactionsInputDto } from '../../application/dtos/GetCreditTransactionsDto';
import type {
  FindCreditTransactionsResult,
  ICreditTransactionRepository,
} from '../../application/ports/ICreditTransactionRepository';
import type { ITransactionContext } from '../../application/ports/ITransactionManager';
import { CreditTransaction } from '../../domain/entities/CreditTransaction';
import {
  CreditTransactionModel,
  type ICreditTransactionDoc,
} from '../models/CreditTransaction.model';
import { toClientSession } from '../services/MongoTransactionManager';

export class MongoCreditTransactionRepository implements ICreditTransactionRepository {
  private indexesSyncedPromise: Promise<void> | null = null;

  private ensureIndexes(): Promise<void> {
    if (!this.indexesSyncedPromise) {
      this.indexesSyncedPromise = CreditTransactionModel.syncIndexes().then(
        () => undefined,
        (error) => {
          this.indexesSyncedPromise = null;
          throw error;
        },
      );
    }
    return this.indexesSyncedPromise;
  }

  private toEntity(doc: ICreditTransactionDoc): CreditTransaction {
    return CreditTransaction.create({
      id: doc._id,
      userId: doc.userId,
      paymentOrderId: doc.paymentOrderId ?? null,
      activityKey: doc.activityKey ?? null,
      amount: doc.amount,
      status: doc.status,
      type: doc.type,
      description: doc.description,
      balanceAfter: doc.balanceAfter ?? null,
      createdBy: doc.createdBy ?? null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  async create(
    transaction: CreditTransaction,
    context?: ITransactionContext,
  ): Promise<CreditTransaction> {
    await this.ensureIndexes();
    const session = toClientSession(context);
    const [doc] = await CreditTransactionModel.create(
      [
        {
          _id: transaction.id,
          userId: transaction.userId,
          ...(transaction.paymentOrderId ? { paymentOrderId: transaction.paymentOrderId } : {}),
          activityKey: transaction.activityKey,
          amount: transaction.amount,
          status: transaction.status,
          type: transaction.type,
          description: transaction.description,
          balanceAfter: transaction.balanceAfter,
          createdBy: transaction.createdBy,
        },
      ],
      session ? { session } : undefined,
    );

    return this.toEntity(doc.toObject());
  }

  private buildFilterQuery(
    filters: Omit<GetAdminCreditTransactionsInputDto, 'page' | 'limit'> & { userId?: string },
  ): Record<string, unknown> {
    const query: Record<string, unknown> = {};

    if (filters.userId !== undefined) {
      query.userId = filters.userId;
    }

    if (filters.type !== undefined) {
      query.type = filters.type;
    }

    if (filters.status !== undefined) {
      query.status = filters.status;
    }

    if (filters.direction === 'earned') {
      query.amount = { $gt: 0 };
    } else if (filters.direction === 'expense') {
      query.amount = { $lt: 0 };
    }

    return query;
  }

  private async findByQuery(
    query: Record<string, unknown>,
    page: number,
    limit: number,
  ): Promise<FindCreditTransactionsResult> {
    const skip = (page - 1) * limit;

    const [docs, total] = await Promise.all([
      CreditTransactionModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean<ICreditTransactionDoc[]>(),
      CreditTransactionModel.countDocuments(query),
    ]);

    return {
      transactions: docs.map((doc) => this.toEntity(doc)),
      total,
    };
  }

  async findManyByUser(
    filters: GetCreditTransactionsInputDto,
  ): Promise<FindCreditTransactionsResult> {
    const query = this.buildFilterQuery(filters);
    return this.findByQuery(query, filters.page, filters.limit);
  }

  async findManyAll(
    filters: GetAdminCreditTransactionsInputDto,
  ): Promise<FindCreditTransactionsResult> {
    const query = this.buildFilterQuery(filters);
    return this.findByQuery(query, filters.page, filters.limit);
  }

  async getPlatformSummary(): Promise<AdminCreditTransactionsSummaryDto> {
    const [result] = await CreditTransactionModel.aggregate<{
      totalTransactions: number;
      totalCreditsEarned: number;
      totalCreditsSpent: number;
    }>([
      {
        $group: {
          _id: null,
          totalTransactions: { $sum: 1 },
          totalCreditsEarned: {
            $sum: { $cond: [{ $gt: ['$amount', 0] }, '$amount', 0] },
          },
          totalCreditsSpent: {
            $sum: { $cond: [{ $lt: ['$amount', 0] }, { $abs: '$amount' }, 0] },
          },
        },
      },
    ]);

    return {
      totalTransactions: result?.totalTransactions ?? 0,
      totalCreditsEarned: result?.totalCreditsEarned ?? 0,
      totalCreditsSpent: result?.totalCreditsSpent ?? 0,
    };
  }
}
