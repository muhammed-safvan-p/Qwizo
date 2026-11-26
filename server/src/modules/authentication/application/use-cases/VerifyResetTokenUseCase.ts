import { AppError } from '../../../../shared/errors/AppError.js';
import type {
  VerifyResetTokenInputDto,
  VerifyResetTokenOutputDto,
} from '../dtos/VerifyResetTokenDto.js';
import type { IPasswordResetTokenRepository } from '../ports/IPasswordResetTokenRepository.js';
import type { IResetTokenService } from '../ports/IResetTokenService.js';
import type { IVerifyResetTokenUseCase } from '../ports/IVerifyResetTokenUseCase.js';

export class VerifyResetTokenUseCase implements IVerifyResetTokenUseCase {
  constructor(
    private readonly passwordResetTokenRepo: IPasswordResetTokenRepository,
    private readonly resetTokenService: IResetTokenService,
  ) {}

  async execute(input: VerifyResetTokenInputDto): Promise<VerifyResetTokenOutputDto> {
    const tokenHash = this.resetTokenService.hashToken(input.token.trim());
    const resetToken = await this.passwordResetTokenRepo.findByTokenHash(tokenHash);

    if (!resetToken || resetToken.isUsed() || resetToken.isExpired()) {
      throw AppError.badRequest('Invalid or expired password reset token');
    }

    return {
      valid: true,
      message: 'Password reset token is valid',
    };
  }
}
