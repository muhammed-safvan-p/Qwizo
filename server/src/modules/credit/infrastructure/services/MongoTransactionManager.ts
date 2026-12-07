import mongoose, { type ClientSession } from 'mongoose';
import type {
  ITransactionContext,
  ITransactionManager,
} from '../../application/ports/ITransactionManager';

export class MongoTransactionManager implements ITransactionManager {
  async runInTransaction<T>(work: (context: ITransactionContext) => Promise<T>): Promise<T> {
    const session = await mongoose.startSession();
    try {
      let result!: T;
      await session.withTransaction(async () => {
        result = await work(session as unknown as ITransactionContext);
      });
      return result;
    } finally {
      await session.endSession();
    }
  }
}

export function toClientSession(context?: ITransactionContext): ClientSession | undefined {
  return context as ClientSession | undefined;
}
