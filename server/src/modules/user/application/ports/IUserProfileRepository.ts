import type { User } from '../../../authentication/domain/entities/User.js';

export interface IUserProfileRepository {
  findById(id: string): Promise<User | null>;
  update(user: User): Promise<void>;
}
