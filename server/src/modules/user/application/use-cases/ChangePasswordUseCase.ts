import type { IChangePasswordUseCase } from '../ports/IChangePasswordUseCase';
import type { IUserProfileRepository } from '../ports/IUserProfileRepository';
import type { IPasswordHasher } from '../../../authentication/application/ports/IPasswordHasher';
import type { ChangePasswordInputDto, ChangePasswordOutputDto } from '../dtos/ChangePasswordDto';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { USER_MESSAGES } from '../constants/userMessages';

export class ChangePasswordUseCase implements IChangePasswordUseCase {
  constructor(
    private readonly userProfileRepository: IUserProfileRepository,
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(input: ChangePasswordInputDto): Promise<ChangePasswordOutputDto> {
    const user = await this.userProfileRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    if (user.authProvider !== 'local' || !user.passwordHash) {
      throw AppError.badRequest(USER_MESSAGES.OAUTH_PASSWORD_CHANGE_UNAVAILABLE);
    }

    const isMatch = await this.passwordHasher.compare(input.currentPassword, user.passwordHash);
    if (!isMatch) {
      throw AppError.unauthorized(USER_MESSAGES.CURRENT_PASSWORD_INCORRECT);
    }

    if (input.currentPassword === input.newPassword) {
      throw AppError.badRequest(USER_MESSAGES.NEW_PASSWORD_SAME_AS_CURRENT);
    }

    const newPasswordHash = await this.passwordHasher.hash(input.newPassword);
    user.updatePassword(newPasswordHash);
    await this.userProfileRepository.update(user);

    return { message: USER_MESSAGES.PASSWORD_CHANGED };
  }
}
