import type { IAdminUserRepository } from '../ports/IAdminUserRepository';
import type { IUpdateUserStatusUseCase } from '../ports/IUpdateUserStatusUseCase';
import type { UpdateUserStatusInputDto, UpdateUserStatusOutputDto } from '../dtos/AdminUserDto';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { ADMIN_MESSAGES } from '../constants/adminMessages';

export class UpdateUserStatusUseCase implements IUpdateUserStatusUseCase {
  constructor(private readonly adminUserRepository: IAdminUserRepository) {}

  async execute(input: UpdateUserStatusInputDto): Promise<UpdateUserStatusOutputDto> {
    if (input.adminId === input.userId) {
      throw AppError.badRequest(ADMIN_MESSAGES.CANNOT_SUSPEND_SELF);
    }

    const user = await this.adminUserRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    if (user.isSuspended !== input.isSuspended) {
      if (input.isSuspended) {
        user.suspend();
      } else {
        user.reactivate();
      }
      await this.adminUserRepository.update(user);
    }

    return {
      user,
      message: input.isSuspended ? ADMIN_MESSAGES.USER_SUSPENDED : ADMIN_MESSAGES.USER_REACTIVATED,
    };
  }
}
