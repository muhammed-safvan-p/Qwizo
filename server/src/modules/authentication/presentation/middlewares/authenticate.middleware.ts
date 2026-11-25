import type { Request, Response, NextFunction } from 'express';
import type { IJwtTokenGenerator } from '../../application/ports/IJwtTokenGenerator.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export const createAuthenticateMiddleware = (jwtTokenGenerator: IJwtTokenGenerator) => {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw AppError.unauthorized('Authorization token is required');
      }

      const token = authHeader.split(' ')[1];
      const payload = await jwtTokenGenerator.verifyAccessToken(token);

      req.userId = payload.userId;
      req.userRole = payload.role;
      next();
    } catch (error) {
      next(error);
    }
  };
};
