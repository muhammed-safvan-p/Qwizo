import type { Request, Response, NextFunction } from 'express';
import type { GetUsersListUseCase } from '../../application/use-cases/GetUsersListUseCase.js';
import { getUsersQuerySchema } from '../validators/adminUser.validator.js';
import { AdminUserMapper } from '../mappers/AdminUserMapper.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';

export class GetUsersListController {
  constructor(private readonly getUsersListUseCase: GetUsersListUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = getUsersQuerySchema.parse(req.query);
      const result = await this.getUsersListUseCase.execute(query);

      ApiResponse.ok(
        res,
        {
          users: AdminUserMapper.toResponseList(result.users),
          pagination: result.pagination,
        },
        'Users retrieved successfully',
      );
    } catch (error) {
      next(error);
    }
  };
}
