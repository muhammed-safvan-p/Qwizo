import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IUpdateCreditRulesUseCase } from '../../application/ports/IUpdateCreditRulesUseCase';
import { CreditConfigMapper } from '../mappers/CreditConfigMapper';
import type { UpdateCreditRulesInput } from '../validators/updateCreditRules.validator';

export class UpdateCreditRulesController {
  constructor(private readonly updateCreditRulesUseCase: IUpdateCreditRulesUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { creditRules } = req.body as UpdateCreditRulesInput;
      const result = await this.updateCreditRulesUseCase.execute({ creditRules });

      ApiResponse.ok(
        res,
        { creditConfig: CreditConfigMapper.toResponse(result.config) },
        CREDIT_MESSAGES.CREDIT_RULES_UPDATED,
      );
    } catch (error) {
      next(error);
    }
  };
}
