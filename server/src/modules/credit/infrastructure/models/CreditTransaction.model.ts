import mongoose, { Schema, type Model } from 'mongoose';
import type {
  CreditTransactionStatus,
  CreditTransactionType,
} from '../../domain/types/CreditTransactionTypes';

export interface ICreditTransactionDoc {
  _id: string;
  userId: string;
  paymentOrderId: string | null;
  activityKey: string | null;
  amount: number;
  status: CreditTransactionStatus;
  type: CreditTransactionType;
  description: string;
  balanceAfter: number | null;
  createdBy: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const creditTransactionSchema = new Schema<ICreditTransactionDoc>(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    userId: {
      type: String,
      required: true,
    },
    paymentOrderId: {
      type: String,
      default: undefined,
    },
    activityKey: {
      type: String,
      default: null,
    },
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      required: true,
    },
    type: {
      type: String,
      enum: ['signup_bonus', 'purchase', 'ai_generation', 'manual_adjustment'],
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    balanceAfter: {
      type: Number,
      default: null,
    },
    createdBy: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'creditTransactions',
  },
);

creditTransactionSchema.index(
  { userId: 1, type: 1 },
  { unique: true, partialFilterExpression: { type: 'signup_bonus' } },
);
creditTransactionSchema.index({ userId: 1, createdAt: -1 });
creditTransactionSchema.index(
  { paymentOrderId: 1 },
  {
    unique: true,
    partialFilterExpression: { paymentOrderId: { $type: 'string' } },
  },
);

export const CreditTransactionModel: Model<ICreditTransactionDoc> =
  mongoose.models.CreditTransaction ||
  mongoose.model<ICreditTransactionDoc>('CreditTransaction', creditTransactionSchema);
