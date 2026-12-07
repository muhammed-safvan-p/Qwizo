import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IUpdateSignupBonusUseCase } from '../../application/ports/IUpdateSignupBonusUseCase';
import { CreditConfigMapper } from '../mappers/CreditConfigMapper';
import type { UpdateSignupBonusInput } from '../validators/updateSignupBonus.validator';

export class UpdateSignupBonusController {
  constructor(private readonly updateSignupBonusUseCase: IUpdateSignupBonusUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { signupBonusCredits } = req.body as UpdateSignupBonusInput;
      const result = await this.updateSignupBonusUseCase.execute({ signupBonusCredits });

      ApiResponse.ok(
        res,
        { creditConfig: CreditConfigMapper.toResponse(result.config) },
        CREDIT_MESSAGES.SIGNUP_BONUS_UPDATED,
      );
    } catch (error) {
      next(error);
    }
  };
}
