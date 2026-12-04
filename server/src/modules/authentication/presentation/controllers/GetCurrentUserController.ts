import type { Request, Response, NextFunction } from 'express';
import type { IGetCurrentUserUseCase } from '../../application/ports/IGetCurrentUserUseCase';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { UserMapper } from '../mappers/UserMapper';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AUTH_MESSAGES } from '../../application/constants/authMessages';

export class GetCurrentUserController {
  constructor(private readonly getCurrentUserUseCase: IGetCurrentUserUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const result = await this.getCurrentUserUseCase.execute({ userId: req.userId });

      ApiResponse.ok(
        res,
        {
          user: UserMapper.toResponse(result.user),
        },
        AUTH_MESSAGES.PROFILE_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
