import { AppError } from '../../../../shared/errors/AppError';
import { AUTH_MESSAGES } from '../constants/authMessages';
import type {
  VerifyResetTokenInputDto,
  VerifyResetTokenOutputDto,
} from '../dtos/VerifyResetTokenDto';
import type { IPasswordResetTokenRepository } from '../ports/IPasswordResetTokenRepository';
import type { IResetTokenService } from '../ports/IResetTokenService';
import type { IVerifyResetTokenUseCase } from '../ports/IVerifyResetTokenUseCase';

export class VerifyResetTokenUseCase implements IVerifyResetTokenUseCase {
  constructor(
    private readonly passwordResetTokenRepo: IPasswordResetTokenRepository,
    private readonly resetTokenService: IResetTokenService,
  ) {}

  async execute(input: VerifyResetTokenInputDto): Promise<VerifyResetTokenOutputDto> {
    const tokenHash = this.resetTokenService.hashToken(input.token.trim());
    const resetToken = await this.passwordResetTokenRepo.findByTokenHash(tokenHash);

    if (!resetToken || resetToken.isUsed() || resetToken.isExpired()) {
      throw AppError.badRequest(AUTH_MESSAGES.INVALID_OR_EXPIRED_RESET_TOKEN);
    }

    return {
      valid: true,
      message: AUTH_MESSAGES.RESET_TOKEN_VALID,
    };
  }
}
