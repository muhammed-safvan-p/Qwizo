import type { Request, Response, NextFunction } from 'express';
import type { UserRole } from '../../domain/types/UserRole';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export const authorizeRole = (requiredRole: UserRole) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.userId || !req.userRole) {
      return next(AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED));
    }

    if (req.userRole !== requiredRole) {
      return next(AppError.forbidden(COMMON_MESSAGES.FORBIDDEN));
    }

    next();
  };
};
