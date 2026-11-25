import type { UserRole } from '../../domain/types/UserRole.js';

export interface JwtPayload {
  userId: string;
  role: UserRole;
}

export interface IJwtTokenGenerator {
  generateAccessToken(payload: JwtPayload): Promise<string>;
  generateRefreshToken(payload: JwtPayload): Promise<string>;
  verifyAccessToken(token: string): Promise<JwtPayload>;
  verifyRefreshToken(token: string): Promise<JwtPayload>;
}
