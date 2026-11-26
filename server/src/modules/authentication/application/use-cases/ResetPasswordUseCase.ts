import { AppError } from '../../../../shared/errors/AppError.js';
import type { ResetPasswordInputDto, ResetPasswordOutputDto } from '../dtos/ResetPasswordDto.js';
import type { IPasswordHasher } from '../ports/IPasswordHasher.js';
import type { IPasswordResetTokenRepository } from '../ports/IPasswordResetTokenRepository.js';
import type { IResetPasswordUseCase } from '../ports/IResetPasswordUseCase.js';
import type { IResetTokenService } from '../ports/IResetTokenService.js';
import type { IUserRepository } from '../ports/IUserRepository.js';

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
      throw AppError.badRequest('Invalid or expired password reset token');
    }

    const user = await this.userRepository.findById(resetToken.userId);
    if (!user || user.isSuspended) {
      throw AppError.badRequest('Invalid or expired password reset token');
    }

    const newPasswordHash = await this.passwordHasher.hash(input.newPassword);
    const consumed = await this.passwordResetTokenRepo.consumeTokenAndResetPassword({
      tokenHash,
      userId: user.id,
      newPasswordHash,
      now: new Date(),
    });

    if (!consumed) {
      throw AppError.badRequest('Invalid or expired password reset token');
    }

    return {
      message: 'Your password has been reset successfully.',
    };
  }
}
