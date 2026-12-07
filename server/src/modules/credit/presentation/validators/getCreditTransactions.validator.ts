import { z } from 'zod';

const emptyToUndefined = (val: unknown): unknown =>
  typeof val === 'string' && val.trim() === '' ? undefined : val;

export const getCreditTransactionsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  type: z.preprocess(
    emptyToUndefined,
    z.enum(['signup_bonus', 'purchase', 'ai_generation', 'manual_adjustment']).optional(),
  ),
  status: z.preprocess(emptyToUndefined, z.enum(['pending', 'completed', 'failed']).optional()),
  direction: z.preprocess(emptyToUndefined, z.enum(['earned', 'expense']).optional()),
  userId: z.preprocess(emptyToUndefined, z.string().trim().min(1).optional()),
});

export type GetCreditTransactionsQueryInput = z.infer<typeof getCreditTransactionsQuerySchema>;
