import type { ClientSession } from 'mongoose';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AppError } from '../../../../shared/errors/AppError';
import type { IUserCreditStore, UserCreditSummary } from '../../application/ports/IUserCreditStore';
import type { UserCredits } from '../../domain/entities/User';
import { UserModel, type IUserDoc } from '../models/User.model';

export class MongoUserCreditStore implements IUserCreditStore {
  async incrementCredits(userId: string, credits: number, session?: unknown): Promise<UserCredits> {
    const clientSession = session as ClientSession | undefined;
    const doc = await UserModel.findByIdAndUpdate(
      userId,
      {
        $inc: {
          'credits.balance': credits,
          'credits.lifetimeEarned': credits,
        },
      },
      { new: true, ...(clientSession ? { session: clientSession } : {}) },
    ).lean<IUserDoc>();

    if (!doc) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    return {
      balance: doc.credits.balance,
      reserved: doc.credits.reserved,
      lifetimeEarned: doc.credits.lifetimeEarned,
      lifetimeSpent: doc.credits.lifetimeSpent,
    };
  }

  async findUserSummariesByIds(userIds: string[]): Promise<Record<string, UserCreditSummary>> {
    const uniqueIds = Array.from(new Set(userIds.filter(Boolean)));
    if (uniqueIds.length === 0) {
      return {};
    }

    const docs = await UserModel.find(
      { _id: { $in: uniqueIds } },
      { _id: 1, name: 1, email: 1 },
    ).lean<Array<Pick<IUserDoc, '_id' | 'name' | 'email'>>>();

    const map: Record<string, UserCreditSummary> = {};
    for (const doc of docs) {
      map[doc._id] = {
        id: doc._id,
        name: doc.name,
        email: doc.email,
      };
    }

    return map;
  }
}
