import type { Request, Response, NextFunction } from 'express';
import type { RefreshTokenUseCase } from '../../application/use-cases/RefreshTokenUseCase.js';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class RefreshTokenController {
  constructor(private readonly refreshTokenUseCase: RefreshTokenUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const refreshToken = req.cookies?.['refresh-token'] as string | undefined;
      if (!refreshToken) {
        throw AppError.unauthorized('Refresh token is required');
      }

      const result = await this.refreshTokenUseCase.execute({ refreshToken });

      res.cookie('refresh-token', result.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/api/auth',
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      });

      ApiResponse.ok(
        res,
        { accessToken: result.accessToken },
        'Access token refreshed successfully',
      );
    } catch (error) {
      next(error);
    }
  };
}
