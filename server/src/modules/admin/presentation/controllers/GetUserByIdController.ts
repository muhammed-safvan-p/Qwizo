import type { Request, Response, NextFunction } from 'express';
import type { IGetUserByIdUseCase } from '../../application/ports/IGetUserByIdUseCase';
import type { GetUserParamsInput } from '../validators/adminUser.validator';
import { AdminUserMapper } from '../mappers/AdminUserMapper';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { ADMIN_MESSAGES } from '../../application/constants/adminMessages';

export class GetUserByIdController {
  constructor(private readonly getUserByIdUseCase: IGetUserByIdUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { userId } = req.validated?.params as GetUserParamsInput;
      const result = await this.getUserByIdUseCase.execute({ userId });

      ApiResponse.ok(
        res,
        { user: AdminUserMapper.toResponse(result.user) },
        ADMIN_MESSAGES.USER_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
