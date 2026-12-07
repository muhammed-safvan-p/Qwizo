import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IUpdateCreditPacksUseCase } from '../../application/ports/IUpdateCreditPacksUseCase';
import { CreditConfigMapper } from '../mappers/CreditConfigMapper';
import type { UpdateCreditPacksInput } from '../validators/updateCreditPacks.validator';

export class UpdateCreditPacksController {
  constructor(private readonly updateCreditPacksUseCase: IUpdateCreditPacksUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { creditPacks } = req.body as UpdateCreditPacksInput;
      const result = await this.updateCreditPacksUseCase.execute({ creditPacks });

      ApiResponse.ok(
        res,
        { creditConfig: CreditConfigMapper.toResponse(result.config) },
        CREDIT_MESSAGES.CREDIT_PACKS_UPDATED,
      );
    } catch (error) {
      next(error);
    }
  };
}
