import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IGetAdminCreditTransactionsUseCase } from '../../application/ports/IGetAdminCreditTransactionsUseCase';
import { CreditTransactionMapper } from '../mappers/CreditTransactionMapper';
import type { GetCreditTransactionsQueryInput } from '../validators/getCreditTransactions.validator';

export class GetAdminCreditTransactionsController {
  constructor(
    private readonly getAdminCreditTransactionsUseCase: IGetAdminCreditTransactionsUseCase,
  ) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = req.validated?.query as GetCreditTransactionsQueryInput;
      const result = await this.getAdminCreditTransactionsUseCase.execute({
        page: query.page,
        limit: query.limit,
        userId: query.userId,
        type: query.type,
        status: query.status,
        direction: query.direction,
      });

      ApiResponse.ok(
        res,
        {
          transactions: result.transactions.map(({ transaction, user }) => ({
            ...CreditTransactionMapper.toResponse(transaction),
            user,
          })),
          summary: result.summary,
          pagination: result.pagination,
        },
        CREDIT_MESSAGES.TRANSACTIONS_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
