import type { Request, Response, NextFunction } from 'express';
import type { UpdateUserProfileUseCase } from '../../application/use-cases/UpdateUserProfileUseCase.js';
import { updateProfileSchema } from '../validators/updateProfile.validator.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import { AppError } from '../../../../shared/errors/AppError.js';
import { UserProfileMapper } from '../mappers/UserProfileMapper.js';

export class UpdateUserProfileController {
  constructor(private readonly updateUserProfileUseCase: UpdateUserProfileUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized('User is not authenticated');
      }

      const validated = updateProfileSchema.parse(req.body);

      const result = await this.updateUserProfileUseCase.execute({
        userId: req.userId,
        fullName: validated.fullName,
        avatarUrl: validated.avatarUrl,
      });

      ApiResponse.ok(
        res,
        { profile: UserProfileMapper.toResponse(result.user) },
        'Profile updated successfully',
      );
    } catch (error) {
      next(error);
    }
  };
}
