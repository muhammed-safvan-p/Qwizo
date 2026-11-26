import { PasswordResetToken } from '../../domain/entities/PasswordResetToken.js';
import type { ForgotPasswordInputDto, ForgotPasswordOutputDto } from '../dtos/ForgotPasswordDto.js';
import type { IEmailService } from '../ports/IEmailService.js';
import type { IForgotPasswordUseCase } from '../ports/IForgotPasswordUseCase.js';
import type { IIdGenerator } from '../ports/IIdGenerator.js';
import type { IPasswordResetTokenRepository } from '../ports/IPasswordResetTokenRepository.js';
import type { IResetTokenService } from '../ports/IResetTokenService.js';
import type { IUserRepository } from '../ports/IUserRepository.js';

const GENERIC_SUCCESS_MESSAGE =
  'If an account with that email exists, a password reset link has been sent.';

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

    if (!user || user.isSuspended || user.authProvider !== 'local') {
      return { message: GENERIC_SUCCESS_MESSAGE };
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

    return { message: GENERIC_SUCCESS_MESSAGE };
  }
}
