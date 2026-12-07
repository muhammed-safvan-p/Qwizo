import type { PaymentOrderStatus } from '../../domain/types/PaymentOrderTypes';

export interface VerifyPaymentInputDto {
  userId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export interface VerifyPaymentOutputDto {
  orderId: string;
  status: PaymentOrderStatus;
  creditsAdded: number;
  balance: number | null;
  alreadyCaptured: boolean;
}
