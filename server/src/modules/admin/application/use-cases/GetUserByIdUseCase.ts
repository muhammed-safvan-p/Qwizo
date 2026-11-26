import type { IAdminUserRepository } from '../ports/IAdminUserRepository.js';
import type { GetUserByIdInputDto, GetUserByIdOutputDto } from '../dtos/AdminUserDto.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class GetUserByIdUseCase {
  constructor(private readonly adminUserRepository: IAdminUserRepository) {}

  async execute(input: GetUserByIdInputDto): Promise<GetUserByIdOutputDto> {
    const user = await this.adminUserRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound('User not found');
    }

    return { user };
  }
}
