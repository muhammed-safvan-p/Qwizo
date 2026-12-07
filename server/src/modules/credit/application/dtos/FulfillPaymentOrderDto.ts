import type { PaymentOrder } from '../../domain/entities/PaymentOrder';
import type { CreditWalletSnapshot } from '../ports/ICreditWalletRepository';

export interface FulfillPaymentOrderInputDto {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string | null;
}

export interface FulfillPaymentOrderOutputDto {
  order: PaymentOrder;
  alreadyCaptured: boolean;
  wallet: CreditWalletSnapshot | null;
}
