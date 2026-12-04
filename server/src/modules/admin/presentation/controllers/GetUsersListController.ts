import type { Request, Response, NextFunction } from 'express';
import type { IGetUsersListUseCase } from '../../application/ports/IGetUsersListUseCase';
import type { GetUsersQueryInput } from '../validators/adminUser.validator';
import { AdminUserMapper } from '../mappers/AdminUserMapper';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { ADMIN_MESSAGES } from '../../application/constants/adminMessages';

export class GetUsersListController {
  constructor(private readonly getUsersListUseCase: IGetUsersListUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = req.validated?.query as GetUsersQueryInput;
      const result = await this.getUsersListUseCase.execute(query);

      ApiResponse.ok(
        res,
        {
          users: AdminUserMapper.toResponseList(result.users),
          pagination: result.pagination,
        },
        ADMIN_MESSAGES.USERS_RETRIEVED,
      );
    } catch (error) {
      next(error);
    }
  };
}
