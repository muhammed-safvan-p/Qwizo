import type { Request, Response, NextFunction } from 'express';
import type { ChangePasswordUseCase } from '../../application/use-cases/ChangePasswordUseCase.js';
import { changePasswordSchema } from '../validators/changePassword.validator.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class ChangePasswordController {
  constructor(private readonly changePasswordUseCase: ChangePasswordUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized('User is not authenticated');
      }

      const validated = changePasswordSchema.parse(req.body);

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
