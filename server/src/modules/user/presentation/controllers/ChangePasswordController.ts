import type { Request, Response, NextFunction } from 'express';
import type { IChangePasswordUseCase } from '../../application/ports/IChangePasswordUseCase';
import type { ChangePasswordInput } from '../validators/changePassword.validator';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export class ChangePasswordController {
  constructor(private readonly changePasswordUseCase: IChangePasswordUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const validated = req.body as ChangePasswordInput;

      const result = await this.changePasswordUseCase.execute({
        userId: req.userId,
        currentPassword: validated.currentPassword,
        newPassword: validated.newPassword,
      });

      ApiResponse.ok(res, null, result.message);
    } catch (error) {
      next(error);
    }
  };
}
