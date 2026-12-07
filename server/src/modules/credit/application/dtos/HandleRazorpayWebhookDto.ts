export interface HandleRazorpayWebhookInputDto {
  rawBody: Buffer | string;
  signature: string;
}

export interface HandleRazorpayWebhookOutputDto {
  event: string;
  processed: boolean;
  razorpayOrderId: string | null;
}
