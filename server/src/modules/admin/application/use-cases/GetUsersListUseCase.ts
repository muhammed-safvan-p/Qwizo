import type { IAdminUserRepository } from '../ports/IAdminUserRepository.js';
import type { GetUsersListInputDto, GetUsersListOutputDto } from '../dtos/AdminUserDto.js';

export class GetUsersListUseCase {
  constructor(private readonly adminUserRepository: IAdminUserRepository) {}

  async execute(input: GetUsersListInputDto): Promise<GetUsersListOutputDto> {
    const { users, total } = await this.adminUserRepository.findMany(input);
    const totalPages = total === 0 ? 0 : Math.ceil(total / input.limit);

    return {
      users,
      pagination: {
        total,
        page: input.page,
        limit: input.limit,
        totalPages,
        hasNextPage: input.page < totalPages,
        hasPrevPage: input.page > 1,
      },
    };
  }
}
