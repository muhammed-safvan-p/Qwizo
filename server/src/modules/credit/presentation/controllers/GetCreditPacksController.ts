import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IGetCreditPacksUseCase } from '../../application/ports/IGetCreditPacksUseCase';

export class GetCreditPacksController {
  constructor(private readonly getCreditPacksUseCase: IGetCreditPacksUseCase) {}

  handle = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.getCreditPacksUseCase.execute();

      ApiResponse.ok(res, { packs: result.packs }, CREDIT_MESSAGES.PACKS_RETRIEVED);
    } catch (error) {
      next(error);
    }
  };
}
