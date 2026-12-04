import type { Request, Response, NextFunction } from 'express';
import type { ILoginUseCase } from '../../application/ports/ILoginUseCase';

import type { LoginInput } from '../validators/login.validator';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { UserMapper } from '../mappers/UserMapper';
import { API_BASE_ROUTES } from '../../../../shared/presentation/constants/apiRoutes';

export class LoginController {
  constructor(private readonly loginUseCase: ILoginUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = req.body as LoginInput;

      const result = await this.loginUseCase.execute(validated);

      res.cookie('refresh-token', result.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: API_BASE_ROUTES.AUTH,
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      });

      ApiResponse.ok(
        res,
        {
          user: UserMapper.toResponse(result.user),
          accessToken: result.accessToken,
        },
        result.message,
      );
    } catch (error) {
      next(error);
    }
  };
}
