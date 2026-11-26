import type { User } from '../../../authentication/domain/entities/User.js';
import type { UserProfileResponseDto } from '../../application/dtos/GetUserProfileDto.js';

export class UserProfileMapper {
  static toResponse(user: User): UserProfileResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl ?? null,
      credits: user.credits,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}
