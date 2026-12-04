import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import type { IForgotPasswordUseCase } from '../../application/ports/IForgotPasswordUseCase';
import type { ForgotPasswordInput } from '../validators/forgotPassword.validator';

export class ForgotPasswordController {
  constructor(private readonly forgotPasswordUseCase: IForgotPasswordUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = req.body as ForgotPasswordInput;
      const result = await this.forgotPasswordUseCase.execute({
        email: validated.email,
      });

      ApiResponse.ok(res, null, result.message);
    } catch (error) {
      next(error);
    }
  };
}
