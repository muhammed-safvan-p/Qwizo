import type { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse.js';

export class LogoutController {
  handle = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      res.clearCookie('refresh-token', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/api/auth',
      });

      ApiResponse.ok(res, null, 'Logged out successfully');
    } catch (error) {
      next(error);
    }
  };
}
