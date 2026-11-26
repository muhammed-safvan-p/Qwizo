import type { IAdminUserRepository } from '../ports/IAdminUserRepository.js';
import type { GetUsersListInputDto, GetUsersListOutputDto } from '../dtos/AdminUserDto.js';

export class GetUsersListUseCase {
  constructor(private readonly adminUserRepository: IAdminUserRepository) {}

  async execute(input: GetUsersListInputDto): Promise<GetUsersListOutputDto> {
    const { users, total } = await this.adminUserRepository.findMany(input);

    return {
      users,
      pagination: {
        total,
        page: input.page,
        limit: input.limit,
        totalPages: Math.ceil(total / input.limit) || 1,
      },
    };
  }
}
