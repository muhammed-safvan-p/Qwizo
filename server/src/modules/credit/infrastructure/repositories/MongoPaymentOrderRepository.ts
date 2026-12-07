import type {
  IPaymentOrderRepository,
  MarkPaymentOrderCapturedParams,
  MarkPaymentOrderFailedParams,
} from '../../application/ports/IPaymentOrderRepository';
import type { ITransactionContext } from '../../application/ports/ITransactionManager';
import { PaymentOrder } from '../../domain/entities/PaymentOrder';
import { PaymentOrderModel, type IPaymentOrderDoc } from '../models/PaymentOrder.model';
import { toClientSession } from '../services/MongoTransactionManager';

export class MongoPaymentOrderRepository implements IPaymentOrderRepository {
  private toEntity(doc: IPaymentOrderDoc): PaymentOrder {
    return PaymentOrder.create({
      id: doc._id,
      userId: doc.userId,
      packId: doc.packId,
      credits: doc.credits,
      amountPaise: doc.amountPaise,
      currency: doc.currency,
      receipt: doc.receipt,
      razorpayOrderId: doc.razorpayOrderId,
      razorpayPaymentId: doc.razorpayPaymentId ?? null,
      razorpaySignature: doc.razorpaySignature ?? null,
      status: doc.status,
      failureReason: doc.failureReason ?? null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  async create(order: PaymentOrder): Promise<PaymentOrder> {
    const doc = await PaymentOrderModel.create({
      _id: order.id,
      userId: order.userId,
      packId: order.packId,
      credits: order.credits,
      amountPaise: order.amountPaise,
      currency: order.currency,
      receipt: order.receipt,
      razorpayOrderId: order.razorpayOrderId,
      razorpayPaymentId: order.razorpayPaymentId,
      razorpaySignature: order.razorpaySignature,
      status: order.status,
      failureReason: order.failureReason,
    });

    return this.toEntity(doc.toObject());
  }

  async findByRazorpayOrderId(razorpayOrderId: string): Promise<PaymentOrder | null> {
    const doc = await PaymentOrderModel.findOne({ razorpayOrderId }).lean<IPaymentOrderDoc>();
    if (!doc) return null;

    return this.toEntity(doc);
  }

  async markCapturedIfCreated(
    params: MarkPaymentOrderCapturedParams,
    context?: ITransactionContext,
  ): Promise<PaymentOrder | null> {
    const session = toClientSession(context);
    const doc = await PaymentOrderModel.findOneAndUpdate(
      {
        razorpayOrderId: params.razorpayOrderId,
        status: 'created',
      },
      {
        $set: {
          status: 'captured',
          razorpayPaymentId: params.razorpayPaymentId,
          razorpaySignature: params.razorpaySignature,
          failureReason: null,
        },
      },
      { new: true, ...(session ? { session } : {}) },
    ).lean<IPaymentOrderDoc>();

    if (!doc) return null;

    return this.toEntity(doc);
  }

  async markFailedIfCreated(params: MarkPaymentOrderFailedParams): Promise<PaymentOrder | null> {
    const doc = await PaymentOrderModel.findOneAndUpdate(
      {
        razorpayOrderId: params.razorpayOrderId,
        status: 'created',
      },
      {
        $set: {
          status: 'failed',
          failureReason: params.failureReason,
        },
      },
      { new: true },
    ).lean<IPaymentOrderDoc>();

    if (!doc) return null;

    return this.toEntity(doc);
  }
}
