import type { IAdminUserRepository } from '../../application/ports/IAdminUserRepository';
import type { GetUsersListInputDto } from '../../application/dtos/AdminUserDto';
import { User } from '../../../authentication/domain/entities/User';
import { type IUserDoc, UserModel } from '../../../authentication/infrastructure/models/User.model';

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class MongoAdminUserRepository implements IAdminUserRepository {
  async findMany(filters: GetUsersListInputDto): Promise<{ users: User[]; total: number }> {
    const query: Record<string, unknown> = {};

    if (filters.search) {
      const pattern = new RegExp(escapeRegex(filters.search), 'i');
      query.$or = [{ name: pattern }, { email: pattern }];
    }

    if (filters.isSuspended !== undefined) {
      query.isSuspended = filters.isSuspended;
    }

    const skip = (filters.page - 1) * filters.limit;

    const [docs, total] = await Promise.all([
      UserModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(filters.limit)
        .lean<IUserDoc[]>(),
      UserModel.countDocuments(query),
    ]);

    return {
      users: docs.map((doc) => this.toEntity(doc)),
      total,
    };
  }

  async findById(userId: string): Promise<User | null> {
    const doc = await UserModel.findById(userId).lean<IUserDoc>();
    if (!doc) return null;
    return this.toEntity(doc);
  }

  async update(user: User): Promise<void> {
    await UserModel.updateOne(
      { _id: user.id },
      {
        $set: {
          isSuspended: user.isSuspended,
          updatedAt: user.updatedAt,
        },
      },
    );
  }

  private toEntity(doc: IUserDoc): User {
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
}
