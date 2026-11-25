import type { UserRole } from '../modules/authentication/domain/types/UserRole.js';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userRole?: UserRole;
    }
  }
}

export {};
