import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IGetCreditConfigUseCase } from '../../application/ports/IGetCreditConfigUseCase';
import { CreditConfigMapper } from '../mappers/CreditConfigMapper';

export class GetCreditConfigController {
  constructor(private readonly getCreditConfigUseCase: IGetCreditConfigUseCase) {}

  handle = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.getCreditConfigUseCase.execute();

      ApiResponse.ok(
        res,
        { creditConfig: CreditConfigMapper.toResponse(result.config) },
        CREDIT_MESSAGES.CONFIG_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
