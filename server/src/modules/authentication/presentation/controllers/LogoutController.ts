import type { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { API_BASE_ROUTES } from '../../../../shared/presentation/constants/apiRoutes';
import { AUTH_MESSAGES } from '../../application/constants/authMessages';

export class LogoutController {
  handle = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      res.clearCookie('refresh-token', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: API_BASE_ROUTES.AUTH,
      });

      ApiResponse.ok(res, null, AUTH_MESSAGES.LOGOUT_SUCCESS);
    } catch (error) {
      next(error);
    }
  };
}
