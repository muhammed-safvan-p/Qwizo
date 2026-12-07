import { z } from 'zod';

export const updateSignupBonusSchema = z.object({
  signupBonusCredits: z
    .number({ error: 'Signup bonus credits must be a number' })
    .int('Signup bonus credits must be an integer')
    .min(0, 'Signup bonus credits cannot be negative'),
});

export type UpdateSignupBonusInput = z.infer<typeof updateSignupBonusSchema>;
