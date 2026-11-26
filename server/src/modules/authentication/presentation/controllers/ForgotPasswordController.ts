import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import type { IForgotPasswordUseCase } from '../../application/ports/IForgotPasswordUseCase.js';
import { forgotPasswordSchema } from '../validators/forgotPassword.validator.js';

export class ForgotPasswordController {
  constructor(private readonly forgotPasswordUseCase: IForgotPasswordUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = forgotPasswordSchema.parse(req.body);
      const result = await this.forgotPasswordUseCase.execute({
        email: validated.email,
      });

      ApiResponse.ok(res, null, result.message);
    } catch (error) {
      next(error);
    }
  };
}
