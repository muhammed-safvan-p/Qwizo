import type { Request, Response, NextFunction } from 'express';
import type { GetUserByIdUseCase } from '../../application/use-cases/GetUserByIdUseCase.js';
import { getUserParamsSchema } from '../validators/adminUser.validator.js';
import { AdminUserMapper } from '../mappers/AdminUserMapper.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';

export class GetUserByIdController {
  constructor(private readonly getUserByIdUseCase: GetUserByIdUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { userId } = getUserParamsSchema.parse(req.params);
      const result = await this.getUserByIdUseCase.execute({ userId });

      ApiResponse.ok(
        res,
        { user: AdminUserMapper.toResponse(result.user) },
        'User profile retrieved successfully',
      );
    } catch (error) {
      next(error);
    }
  };
}
