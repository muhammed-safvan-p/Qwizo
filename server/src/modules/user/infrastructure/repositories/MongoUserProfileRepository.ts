import type { IUserProfileRepository } from '../../application/ports/IUserProfileRepository.js';
import { User } from '../../../authentication/domain/entities/User.js';
import {
  type IUserDoc,
  UserModel,
} from '../../../authentication/infrastructure/models/User.model.js';

export class MongoUserProfileRepository implements IUserProfileRepository {
  async findById(id: string): Promise<User | null> {
    const doc = await UserModel.findById(id).lean<IUserDoc>();
    if (!doc) return null;

    return User.create({
      id: doc._id,
      name: doc.name,
      email: doc.email,
      passwordHash: doc.passwordHash,
      role: doc.role,
      avatarUrl: doc.avatarUrl,
      isSuspended: doc.isSuspended,
      authProvider: doc.authProvider,
      credits: doc.credits,
      createdAt: doc.createdAt ?? new Date(),
      updatedAt: doc.updatedAt ?? new Date(),
    });
  }

  async update(user: User): Promise<void> {
    await UserModel.updateOne(
      { _id: user.id },
      {
        $set: {
          name: user.name,
          passwordHash: user.passwordHash,
          avatarUrl: user.avatarUrl ?? null,
          updatedAt: user.updatedAt,
        },
      },
    );
  }
}
