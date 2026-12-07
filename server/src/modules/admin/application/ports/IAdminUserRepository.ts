import type { User } from '../../../authentication/domain/entities/User';
import type { GetUsersListInputDto } from '../dtos/AdminUserDto';

export interface IAdminUserRepository {
  findMany(filters: GetUsersListInputDto): Promise<{ users: User[]; total: number }>;
  findById(userId: string): Promise<User | null>;
  update(user: User): Promise<void>;
}
