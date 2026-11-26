import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import type { IResetPasswordUseCase } from '../../application/ports/IResetPasswordUseCase.js';
import { resetPasswordSchema } from '../validators/resetPassword.validator.js';

export class ResetPasswordController {
  constructor(private readonly resetPasswordUseCase: IResetPasswordUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = resetPasswordSchema.parse(req.body);
      const result = await this.resetPasswordUseCase.execute({
        token: validated.token,
        newPassword: validated.newPassword,
      });

      res.clearCookie('refresh-token', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/api/auth',
      });

      ApiResponse.ok(res, null, result.message);
    } catch (error) {
      next(error);
    }
  };
}
