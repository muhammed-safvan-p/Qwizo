import type { IGetUserByIdUseCase } from '../ports/IGetUserByIdUseCase';
import type { IAdminUserRepository } from '../ports/IAdminUserRepository';
import type { GetUserByIdInputDto, GetUserByIdOutputDto } from '../dtos/AdminUserDto';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export class GetUserByIdUseCase implements IGetUserByIdUseCase {
  constructor(private readonly adminUserRepository: IAdminUserRepository) {}

  async execute(input: GetUserByIdInputDto): Promise<GetUserByIdOutputDto> {
    const user = await this.adminUserRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    return { user };
  }
}
