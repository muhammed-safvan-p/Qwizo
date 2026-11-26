import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import type { IVerifyResetTokenUseCase } from '../../application/ports/IVerifyResetTokenUseCase.js';
import { verifyResetTokenQuerySchema } from '../validators/verifyResetToken.validator.js';

export class VerifyResetTokenController {
  constructor(private readonly verifyResetTokenUseCase: IVerifyResetTokenUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = verifyResetTokenQuerySchema.parse(req.query);
      const result = await this.verifyResetTokenUseCase.execute({
        token: validated.token,
      });

      ApiResponse.ok(res, { valid: result.valid }, result.message);
    } catch (error) {
      next(error);
    }
  };
}
