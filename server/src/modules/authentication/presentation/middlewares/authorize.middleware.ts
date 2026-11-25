import type { Request, Response, NextFunction } from 'express';
import type { UserRole } from '../../domain/types/UserRole.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export const authorizeRole = (requiredRole: UserRole) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.userId || !req.userRole) {
      return next(AppError.unauthorized('User is not authenticated'));
    }

    if (req.userRole !== requiredRole) {
      return next(AppError.forbidden('You do not have permission to access this resource'));
    }

    next();
  };
};
