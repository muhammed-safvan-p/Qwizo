import { AppError } from '../../../../shared/errors/AppError';
import { AUTH_MESSAGES } from '../constants/authMessages';
import type { ResetPasswordInputDto, ResetPasswordOutputDto } from '../dtos/ResetPasswordDto';
import type { IPasswordHasher } from '../ports/IPasswordHasher';
import type { IPasswordResetTokenRepository } from '../ports/IPasswordResetTokenRepository';
import type { IResetPasswordUseCase } from '../ports/IResetPasswordUseCase';
import type { IResetTokenService } from '../ports/IResetTokenService';
import type { IUserRepository } from '../ports/IUserRepository';

export class ResetPasswordUseCase implements IResetPasswordUseCase {
  constructor(
    private readonly passwordResetTokenRepo: IPasswordResetTokenRepository,
    private readonly userRepository: IUserRepository,
    private readonly resetTokenService: IResetTokenService,
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(input: ResetPasswordInputDto): Promise<ResetPasswordOutputDto> {
    const tokenHash = this.resetTokenService.hashToken(input.token.trim());
    const resetToken = await this.passwordResetTokenRepo.findByTokenHash(tokenHash);

    if (!resetToken || resetToken.isUsed() || resetToken.isExpired()) {
      throw AppError.badRequest(AUTH_MESSAGES.INVALID_OR_EXPIRED_RESET_TOKEN);
    }

    const user = await this.userRepository.findById(resetToken.userId);
    if (!user || user.isSuspended) {
      throw AppError.badRequest(AUTH_MESSAGES.INVALID_OR_EXPIRED_RESET_TOKEN);
    }

    const newPasswordHash = await this.passwordHasher.hash(input.newPassword);
    const consumed = await this.passwordResetTokenRepo.consumeTokenAndResetPassword({
      tokenHash,
      userId: user.id,
      newPasswordHash,
      now: new Date(),
    });

    if (!consumed) {
      throw AppError.badRequest(AUTH_MESSAGES.INVALID_OR_EXPIRED_RESET_TOKEN);
    }

    return {
      message: AUTH_MESSAGES.PASSWORD_RESET_SUCCESS,
    };
  }
}
