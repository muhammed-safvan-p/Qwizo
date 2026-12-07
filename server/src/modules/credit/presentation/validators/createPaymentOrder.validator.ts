import { z } from 'zod';

export const createPaymentOrderSchema = z.object({
  packId: z.string().trim().min(1, 'Pack ID is required'),
});

export type CreatePaymentOrderInput = z.infer<typeof createPaymentOrderSchema>;
