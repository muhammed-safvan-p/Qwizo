import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import type { IVerifyResetTokenUseCase } from '../../application/ports/IVerifyResetTokenUseCase';
import type { VerifyResetTokenQueryInput } from '../validators/verifyResetToken.validator';

export class VerifyResetTokenController {
  constructor(private readonly verifyResetTokenUseCase: IVerifyResetTokenUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = req.validated?.query as VerifyResetTokenQueryInput;
      const result = await this.verifyResetTokenUseCase.execute({
        token: validated.token,
      });

      ApiResponse.ok(res, { valid: result.valid }, result.message);
    } catch (error) {
      next(error);
    }
  };
}
