import type { PaymentOrder } from '../../domain/entities/PaymentOrder';
import type { ITransactionContext } from './ITransactionManager';

export interface MarkPaymentOrderCapturedParams {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string | null;
}

export interface MarkPaymentOrderFailedParams {
  razorpayOrderId: string;
  failureReason: string;
}

export interface IPaymentOrderRepository {
  create(order: PaymentOrder): Promise<PaymentOrder>;
  findByRazorpayOrderId(razorpayOrderId: string): Promise<PaymentOrder | null>;
  markCapturedIfCreated(
    params: MarkPaymentOrderCapturedParams,
    context?: ITransactionContext,
  ): Promise<PaymentOrder | null>;
  markFailedIfCreated(params: MarkPaymentOrderFailedParams): Promise<PaymentOrder | null>;
}
