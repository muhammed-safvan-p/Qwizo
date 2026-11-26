export interface IResetTokenService {
  generateRawToken(): string;
  hashToken(rawToken: string): string;
}
