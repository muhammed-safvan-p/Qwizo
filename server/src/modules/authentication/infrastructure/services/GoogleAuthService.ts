import { OAuth2Client } from 'google-auth-library';

import type {
  GoogleUserProfile,
  IGoogleAuthService,
} from '../../application/ports/IGoogleAuthService';

import { AppError } from '../../../../shared/errors/AppError';

export class GoogleAuthService implements IGoogleAuthService {
  private client: OAuth2Client | null = null;

  constructor(
    private clientId: string,
    private clientSecret: string,
  ) {
    if (clientId && clientSecret) {
      this.client = new OAuth2Client(clientId, clientSecret, 'postmessage');
    }
  }

  private getClient(): { client: OAuth2Client; clientId: string } {
    const resolvedClientId = this.clientId || process.env.GOOGLE_CLIENT_ID || '';
    const resolvedClientSecret = this.clientSecret || process.env.GOOGLE_CLIENT_SECRET || '';

    if (!resolvedClientId || !resolvedClientSecret) {
      throw AppError.internal('Google OAuth is not configured on the server');
    }

    if (
      !this.client ||
      this.clientId !== resolvedClientId ||
      this.clientSecret !== resolvedClientSecret
    ) {
      this.clientId = resolvedClientId;
      this.clientSecret = resolvedClientSecret;
      this.client = new OAuth2Client(resolvedClientId, resolvedClientSecret, 'postmessage');
    }

    return { client: this.client, clientId: resolvedClientId };
  }

  async verifyAuthCode(code: string): Promise<GoogleUserProfile> {
    const { client, clientId } = this.getClient();

    try {
      const { tokens } = await client.getToken(code);
      if (!tokens.id_token) {
        throw AppError.unauthorized('Failed to retrieve Google ID token');
      }

      const ticket = await client.verifyIdToken({
        idToken: tokens.id_token,
        audience: clientId,
      });

      const payload = ticket.getPayload();
      if (!payload || !payload.email) {
        throw AppError.unauthorized('Invalid Google token payload');
      }

      return {
        email: payload.email.toLowerCase().trim(),
        name: payload.name?.trim() || payload.email.split('@')[0] || 'User',
        avatarUrl: payload.picture ?? null,
        emailVerified: Boolean(payload.email_verified),
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw AppError.unauthorized('Invalid or expired Google authorization code');
    }
  }
}
