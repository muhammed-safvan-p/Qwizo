export interface CreatePaymentOrderInputDto {
  userId: string;
  packId: string;
}

export interface CreatePaymentOrderOutputDto {
  orderId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  keyId: string;
  credits: number;
  packId: string;
}
