import type { Request, Response, NextFunction } from 'express';
import type { IUpdateUserStatusUseCase } from '../../application/ports/IUpdateUserStatusUseCase';
import type { GetUserParamsInput, UpdateUserStatusInput } from '../validators/adminUser.validator';
import { AdminUserMapper } from '../mappers/AdminUserMapper';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export class UpdateUserStatusController {
  constructor(private readonly updateUserStatusUseCase: IUpdateUserStatusUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const { userId } = req.validated?.params as GetUserParamsInput;
      const { isSuspended } = req.body as UpdateUserStatusInput;

      const result = await this.updateUserStatusUseCase.execute({
        adminId: req.userId,
        userId,
        isSuspended,
      });

      ApiResponse.ok(res, { user: AdminUserMapper.toResponse(result.user) }, result.message);
    } catch (error) {
      next(error);
    }
  };
}
