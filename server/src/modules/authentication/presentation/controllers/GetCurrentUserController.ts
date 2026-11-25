import type { Request, Response, NextFunction } from 'express';
import type { GetCurrentUserUseCase } from '../../application/use-cases/GetCurrentUserUseCase.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import { UserMapper } from '../mappers/UserMapper.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class GetCurrentUserController {
  constructor(private readonly getCurrentUserUseCase: GetCurrentUserUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized('User is not authenticated');
      }

      const result = await this.getCurrentUserUseCase.execute({ userId: req.userId });

      ApiResponse.ok(
        res,
        {
          user: UserMapper.toResponse(result.user),
        },
        'User profile retrieved successfully',
      );
    } catch (error) {
      next(error);
    }
  };
}
