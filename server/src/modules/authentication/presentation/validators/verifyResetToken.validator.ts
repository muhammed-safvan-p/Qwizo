import { z } from 'zod';

export const verifyResetTokenQuerySchema = z.object({
  token: z.string().trim().min(1, 'Reset token is required'),
});

export type VerifyResetTokenQueryInput = z.infer<typeof verifyResetTokenQuerySchema>;
