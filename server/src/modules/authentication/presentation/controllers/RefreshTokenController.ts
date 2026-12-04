import type { Request, Response, NextFunction } from 'express';
import type { IRefreshTokenUseCase } from '../../application/ports/IRefreshTokenUseCase';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { AppError } from '../../../../shared/errors/AppError';
import { API_BASE_ROUTES } from '../../../../shared/presentation/constants/apiRoutes';
import { AUTH_MESSAGES } from '../../application/constants/authMessages';

export class RefreshTokenController {
  constructor(private readonly refreshTokenUseCase: IRefreshTokenUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const refreshToken = req.cookies?.['refresh-token'] as string | undefined;
      if (!refreshToken) {
        throw AppError.unauthorized(AUTH_MESSAGES.REFRESH_TOKEN_REQUIRED);
      }

      const result = await this.refreshTokenUseCase.execute({ refreshToken });

      res.cookie('refresh-token', result.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: API_BASE_ROUTES.AUTH,
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      });

      ApiResponse.ok(res, { accessToken: result.accessToken }, AUTH_MESSAGES.TOKEN_REFRESHED);
    } catch (error) {
      next(error);
    }
  };
}
