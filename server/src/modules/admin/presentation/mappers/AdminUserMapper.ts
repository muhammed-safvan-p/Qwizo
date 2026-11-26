import type { User } from '../../../authentication/domain/entities/User.js';
import type { AdminUserResponseDto } from '../../application/dtos/AdminUserDto.js';

export class AdminUserMapper {
  static toResponse(user: User): AdminUserResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl ?? null,
      isSuspended: user.isSuspended,
      authProvider: user.authProvider,
      credits: user.credits,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  static toResponseList(users: User[]): AdminUserResponseDto[] {
    return users.map((user) => this.toResponse(user));
  }
}
