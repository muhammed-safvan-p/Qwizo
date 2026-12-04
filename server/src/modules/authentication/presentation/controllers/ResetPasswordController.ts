import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import type { IResetPasswordUseCase } from '../../application/ports/IResetPasswordUseCase';
import type { ResetPasswordInput } from '../validators/resetPassword.validator';
import { API_BASE_ROUTES } from '../../../../shared/presentation/constants/apiRoutes';

export class ResetPasswordController {
  constructor(private readonly resetPasswordUseCase: IResetPasswordUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = req.body as ResetPasswordInput;
      const result = await this.resetPasswordUseCase.execute({
        token: validated.token,
        newPassword: validated.newPassword,
      });

      res.clearCookie('refresh-token', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: API_BASE_ROUTES.AUTH,
      });

      ApiResponse.ok(res, null, result.message);
    } catch (error) {
      next(error);
    }
  };
}
