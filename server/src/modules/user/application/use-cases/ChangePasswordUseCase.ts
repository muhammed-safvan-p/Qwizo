import type { IUserProfileRepository } from '../ports/IUserProfileRepository.js';
import type { IPasswordHasher } from '../../../authentication/application/ports/IPasswordHasher.js';
import type { ChangePasswordInputDto, ChangePasswordOutputDto } from '../dtos/ChangePasswordDto.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class ChangePasswordUseCase {
  constructor(
    private readonly userProfileRepository: IUserProfileRepository,
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(input: ChangePasswordInputDto): Promise<ChangePasswordOutputDto> {
    const user = await this.userProfileRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound('User not found');
    }

    if (!user.passwordHash) {
      throw AppError.badRequest('Password change is not available for OAuth accounts');
    }

    const isMatch = await this.passwordHasher.compare(input.currentPassword, user.passwordHash);
    if (!isMatch) {
      throw AppError.unauthorized('Current password is incorrect');
    }

    if (input.currentPassword === input.newPassword) {
      throw AppError.badRequest('New password must be different from current password');
    }

    const newPasswordHash = await this.passwordHasher.hash(input.newPassword);
    user.updatePassword(newPasswordHash);
    await this.userProfileRepository.update(user);

    return { message: 'Password changed successfully' };
  }
}
