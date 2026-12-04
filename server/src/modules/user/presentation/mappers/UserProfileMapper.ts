import type { User } from '../../../authentication/domain/entities/User';
import type { UserProfileResponseDto } from '../../application/dtos/GetUserProfileDto';

export class UserProfileMapper {
  static toResponse(user: User): UserProfileResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      authProvider: user.authProvider,
      avatarUrl: user.avatarUrl ?? null,
      credits: user.credits,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}
