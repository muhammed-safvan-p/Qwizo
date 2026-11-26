import type { User } from '../../../authentication/domain/entities/User.js';
import type { GetUsersListInputDto } from '../dtos/AdminUserDto.js';

export interface IAdminUserRepository {
  findMany(filters: GetUsersListInputDto): Promise<{ users: User[]; total: number }>;
  findById(userId: string): Promise<User | null>;
}
