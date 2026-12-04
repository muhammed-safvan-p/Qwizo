export interface GoogleUserProfile {
  email: string;
  name: string;
  avatarUrl: string | null;
  emailVerified: boolean;
}

export interface IGoogleAuthService {
  verifyAuthCode(code: string): Promise<GoogleUserProfile>;
}
