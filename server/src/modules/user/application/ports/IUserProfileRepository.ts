import type { User } from '../../../authentication/domain/entities/User';

export interface IUserProfileRepository {
  findById(id: string): Promise<User | null>;
  update(user: User): Promise<void>;
}
