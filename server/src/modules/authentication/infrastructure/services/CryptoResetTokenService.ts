import crypto from 'node:crypto';
import type { IResetTokenService } from '../../application/ports/IResetTokenService.js';

export class CryptoResetTokenService implements IResetTokenService {
  generateRawToken(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  hashToken(rawToken: string): string {
    return crypto.createHash('sha256').update(rawToken).digest('hex');
  }
}
