import type { Request, Response, NextFunction } from 'express';
import type { IJwtTokenGenerator } from '../../application/ports/IJwtTokenGenerator';
import type { IUserRepository } from '../../application/ports/IUserRepository';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AUTH_MESSAGES } from '../../application/constants/authMessages';

export const createAuthenticateMiddleware = (
  jwtTokenGenerator: IJwtTokenGenerator,
  userRepository: IUserRepository,
) => {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw AppError.unauthorized(AUTH_MESSAGES.AUTH_TOKEN_REQUIRED);
      }

      const token = authHeader.split(' ')[1];
      const payload = await jwtTokenGenerator.verifyAccessToken(token);

      const user = await userRepository.findById(payload.userId);
      if (!user) {
        throw AppError.unauthorized(AUTH_MESSAGES.USER_NO_LONGER_EXISTS);
      }

      if (user.isSuspended) {
        throw AppError.forbidden(COMMON_MESSAGES.ACCOUNT_SUSPENDED);
      }

      req.userId = user.id;
      req.userRole = user.role;
      next();
    } catch (error) {
      next(error);
    }
  };
};
