import type { NextFunction, Request, Response } from 'express';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AppError } from '../../../../shared/errors/AppError';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IGetCreditTransactionsUseCase } from '../../application/ports/IGetCreditTransactionsUseCase';
import { CreditTransactionMapper } from '../mappers/CreditTransactionMapper';
import type { GetCreditTransactionsQueryInput } from '../validators/getCreditTransactions.validator';

export class GetCreditTransactionsController {
  constructor(private readonly getCreditTransactionsUseCase: IGetCreditTransactionsUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const query = req.validated?.query as GetCreditTransactionsQueryInput;
      const result = await this.getCreditTransactionsUseCase.execute({
        userId: req.userId,
        page: query.page,
        limit: query.limit,
        type: query.type,
        status: query.status,
        direction: query.direction,
      });

      ApiResponse.ok(
        res,
        {
          transactions: CreditTransactionMapper.toResponseList(result.transactions),
          pagination: result.pagination,
        },
        CREDIT_MESSAGES.TRANSACTIONS_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
