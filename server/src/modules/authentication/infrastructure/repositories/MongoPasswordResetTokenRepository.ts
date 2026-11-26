import mongoose, { type ClientSession } from 'mongoose';
import type {
  ConsumeResetTokenParams,
  IPasswordResetTokenRepository,
} from '../../application/ports/IPasswordResetTokenRepository.js';
import { PasswordResetToken } from '../../domain/entities/PasswordResetToken.js';
import {
  PasswordResetTokenModel,
  type IPasswordResetTokenDoc,
} from '../models/PasswordResetToken.model.js';
import { UserModel } from '../models/User.model.js';

export class MongoPasswordResetTokenRepository implements IPasswordResetTokenRepository {
  async create(token: PasswordResetToken): Promise<void> {
    await PasswordResetTokenModel.create({
      _id: token.id,
      userId: token.userId,
      tokenHash: token.tokenHash,
      expiresAt: token.expiresAt,
      usedAt: token.usedAt,
      createdAt: token.createdAt,
    });
  }

  async invalidateActiveTokensForUser(userId: string, now: Date = new Date()): Promise<void> {
    await PasswordResetTokenModel.updateMany({ userId, usedAt: null }, { $set: { usedAt: now } });
  }

  async findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null> {
    const doc = await PasswordResetTokenModel.findOne({
      tokenHash,
    }).lean<IPasswordResetTokenDoc>();

    if (!doc) return null;
    return this.toEntity(doc);
  }

  async consumeTokenAndResetPassword(params: ConsumeResetTokenParams): Promise<boolean> {
    const runSteps = async (session?: ClientSession): Promise<boolean> => {
      const consumedToken = await PasswordResetTokenModel.findOneAndUpdate(
        {
          tokenHash: params.tokenHash,
          userId: params.userId,
          usedAt: null,
          expiresAt: { $gt: params.now },
        },
        { $set: { usedAt: params.now } },
        { new: true, ...(session ? { session } : {}) },
      );

      if (!consumedToken) {
        return false;
      }

      await UserModel.updateOne(
        { _id: params.userId },
        { $set: { passwordHash: params.newPasswordHash, updatedAt: params.now } },
        session ? { session } : undefined,
      );

      await PasswordResetTokenModel.updateMany(
        { userId: params.userId, usedAt: null },
        { $set: { usedAt: params.now } },
        session ? { session } : undefined,
      );

      return true;
    };

    const session = await mongoose.startSession();
    try {
      let result = false;
      await session.withTransaction(async () => {
        result = await runSteps(session);
      });
      return result;
    } catch (error) {
      // Standalone MongoDB instances without a replica set do not support transactions
      const message = error instanceof Error ? error.message : '';
      if (
        message.includes('Transaction numbers are only allowed') ||
        message.includes('does not support transactions')
      ) {
        return runSteps();
      }
      throw error;
    } finally {
      await session.endSession();
    }
  }

  private toEntity(doc: IPasswordResetTokenDoc): PasswordResetToken {
    return PasswordResetToken.create({
      id: doc._id,
      userId: doc.userId,
      tokenHash: doc.tokenHash,
      expiresAt: doc.expiresAt,
      usedAt: doc.usedAt,
      createdAt: doc.createdAt,
    });
  }
}
