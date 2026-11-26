import type { Request, Response, NextFunction } from 'express';
import type { GetUserProfileUseCase } from '../../application/use-cases/GetUserProfileUseCase.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import { AppError } from '../../../../shared/errors/AppError.js';
import { UserProfileMapper } from '../mappers/UserProfileMapper.js';

export class GetUserProfileController {
  constructor(private readonly getUserProfileUseCase: GetUserProfileUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized('User is not authenticated');
      }

      const result = await this.getUserProfileUseCase.execute({ userId: req.userId });

      ApiResponse.ok(
        res,
        { profile: UserProfileMapper.toResponse(result.user) },
        'User profile retrieved successfully',
      );
    } catch (error) {
      next(error);
    }
  };
}
