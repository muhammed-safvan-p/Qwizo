import type { Request, Response, NextFunction } from 'express';
import type { IGoogleAuthUseCase } from '../../application/ports/IGoogleAuthUseCase';

import { AppError } from '../../../../shared/errors/AppError';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { UserMapper } from '../mappers/UserMapper';
import { API_BASE_ROUTES } from '../../../../shared/presentation/constants/apiRoutes';
import { AUTH_MESSAGES } from '../../application/constants/authMessages';

export class GoogleAuthController {
  constructor(private readonly googleAuthUseCase: IGoogleAuthUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
      if (!code) {
        throw AppError.badRequest(AUTH_MESSAGES.GOOGLE_CODE_REQUIRED);
      }

      const result = await this.googleAuthUseCase.execute({ code });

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
