import { z } from 'zod';

export const creditPackSchema = z.object({
  packId: z.string().trim().min(1, 'Pack ID is required'),
  name: z.string().trim().min(1, 'Pack name is required'),
  credits: z
    .number({ error: 'Credits must be a number' })
    .int('Credits must be an integer')
    .min(1, 'Credits must be at least 1'),
  priceINR: z
    .number({ error: 'Price in INR must be a number' })
    .positive('Price in INR must be greater than 0'),
  description: z.string().trim().default(''),
  isActive: z.boolean().optional(),
});

export const updateCreditPacksSchema = z.object({
  creditPacks: z.array(creditPackSchema).refine(
    (packs) => {
      const ids = packs.map((p) => p.packId);
      return new Set(ids).size === ids.length;
    },
    { message: 'Duplicate packId values are not allowed' },
  ),
});

export type UpdateCreditPacksInput = z.infer<typeof updateCreditPacksSchema>;
