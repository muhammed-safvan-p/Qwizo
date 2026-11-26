import type { PasswordResetToken } from '../../domain/entities/PasswordResetToken.js';

export interface ConsumeResetTokenParams {
  tokenHash: string;
  userId: string;
  newPasswordHash: string;
  now: Date;
}

export interface IPasswordResetTokenRepository {
  create(token: PasswordResetToken): Promise<void>;
  invalidateActiveTokensForUser(userId: string, now?: Date): Promise<void>;
  findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null>;
  consumeTokenAndResetPassword(params: ConsumeResetTokenParams): Promise<boolean>;
}
