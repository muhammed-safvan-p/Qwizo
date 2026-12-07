import mongoose, { Schema, type Model } from 'mongoose';
import type { PaymentOrderStatus } from '../../domain/types/PaymentOrderTypes';

export interface IPaymentOrderDoc {
  _id: string;
  userId: string;
  packId: string;
  credits: number;
  amountPaise: number;
  currency: string;
  receipt: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  razorpaySignature: string | null;
  status: PaymentOrderStatus;
  failureReason: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const paymentOrderSchema = new Schema<IPaymentOrderDoc>(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    userId: {
      type: String,
      required: true,
    },
    packId: {
      type: String,
      required: true,
      trim: true,
    },
    credits: {
      type: Number,
      required: true,
    },
    amountPaise: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      default: 'INR',
    },
    receipt: {
      type: String,
      required: true,
      trim: true,
    },
    razorpayOrderId: {
      type: String,
      required: true,
      trim: true,
    },
    razorpayPaymentId: {
      type: String,
      default: null,
    },
    razorpaySignature: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ['created', 'captured', 'failed', 'refunded'],
      required: true,
      default: 'created',
    },
    failureReason: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'paymentOrders',
  },
);

paymentOrderSchema.index({ razorpayOrderId: 1 }, { unique: true });
paymentOrderSchema.index({ userId: 1, createdAt: -1 });

export const PaymentOrderModel: Model<IPaymentOrderDoc> =
  mongoose.models.PaymentOrder ||
  mongoose.model<IPaymentOrderDoc>('PaymentOrder', paymentOrderSchema);
