import type { Request, Response, NextFunction } from 'express';
import type { IGetUserProfileUseCase } from '../../application/ports/IGetUserProfileUseCase';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { AppError } from '../../../../shared/errors/AppError';
import { UserProfileMapper } from '../mappers/UserProfileMapper';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { USER_MESSAGES } from '../../application/constants/userMessages';

export class GetUserProfileController {
  constructor(private readonly getUserProfileUseCase: IGetUserProfileUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const result = await this.getUserProfileUseCase.execute({ userId: req.userId });

      ApiResponse.ok(
        res,
        { profile: UserProfileMapper.toResponse(result.user) },
        USER_MESSAGES.PROFILE_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
