import { PasswordResetToken } from '../../domain/entities/PasswordResetToken';
import type { ForgotPasswordInputDto, ForgotPasswordOutputDto } from '../dtos/ForgotPasswordDto';
import type { IEmailService } from '../ports/IEmailService';
import type { IForgotPasswordUseCase } from '../ports/IForgotPasswordUseCase';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { IPasswordResetTokenRepository } from '../ports/IPasswordResetTokenRepository';
import type { IResetTokenService } from '../ports/IResetTokenService';
import type { IUserRepository } from '../ports/IUserRepository';
import { AUTH_MESSAGES } from '../constants/authMessages';

export class ForgotPasswordUseCase implements IForgotPasswordUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly passwordResetTokenRepo: IPasswordResetTokenRepository,
    private readonly resetTokenService: IResetTokenService,
    private readonly emailService: IEmailService,
    private readonly idGenerator: IIdGenerator,
    private readonly frontendUrl: string,
    private readonly expiryMinutes: number,
  ) {}

  async execute(input: ForgotPasswordInputDto): Promise<ForgotPasswordOutputDto> {
    const email = input.email.toLowerCase().trim();
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      return { message: AUTH_MESSAGES.FORGOT_PASSWORD_INVALID_EMAIL };
    }

    if (user.isSuspended) {
      return { message: AUTH_MESSAGES.FORGOT_PASSWORD_SUSPENDED };
    }

    if (user.authProvider === 'google') {
      return { message: AUTH_MESSAGES.FORGOT_PASSWORD_GOOGLE_ONLY };
    }

    const now = new Date();
    await this.passwordResetTokenRepo.invalidateActiveTokensForUser(user.id, now);

    const rawToken = this.resetTokenService.generateRawToken();
    const tokenHash = this.resetTokenService.hashToken(rawToken);
    const expiresAt = new Date(now.getTime() + this.expiryMinutes * 60 * 1000);

    const resetToken = PasswordResetToken.createNew({
      id: this.idGenerator.generate(),
      userId: user.id,
      tokenHash,
      expiresAt,
    });

    await this.passwordResetTokenRepo.create(resetToken);

    const baseUrl = this.frontendUrl.replace(/\/+$/, '');
    const resetLink = `${baseUrl}/reset-password?token=${rawToken}`;

    await this.emailService.sendPasswordResetLink(user.email, user.name, resetLink);

    return { message: AUTH_MESSAGES.FORGOT_PASSWORD_EMAIL_SENT };
  }
}
