import type { UserRole } from '../modules/authentication/domain/types/UserRole';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userRole?: UserRole;
      validated?: {
        body?: unknown;
        query?: unknown;
        params?: unknown;
      };
    }
  }
}

export {};
