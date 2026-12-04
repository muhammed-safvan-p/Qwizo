import type { Request, Response, NextFunction } from 'express';
import type { IUpdateUserProfileUseCase } from '../../application/ports/IUpdateUserProfileUseCase';
import type { UpdateProfileInput } from '../validators/updateProfile.validator';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { AppError } from '../../../../shared/errors/AppError';
import { UserProfileMapper } from '../mappers/UserProfileMapper';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { USER_MESSAGES } from '../../application/constants/userMessages';

export class UpdateUserProfileController {
  constructor(private readonly updateUserProfileUseCase: IUpdateUserProfileUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const validated = req.body as UpdateProfileInput;

      const result = await this.updateUserProfileUseCase.execute({
        userId: req.userId,
        fullName: validated.fullName,
        avatarUrl: validated.avatarUrl,
      });

      ApiResponse.ok(
        res,
        { profile: UserProfileMapper.toResponse(result.user) },
        USER_MESSAGES.PROFILE_UPDATED,
      );
    } catch (error) {
      next(error);
    }
  };
}
