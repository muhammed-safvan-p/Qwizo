import { z } from 'zod';

export const updateCreditRulesSchema = z.object({
  creditRules: z.record(
    z.string().trim().min(1, 'Activity key cannot be empty'),
    z
      .number({ error: 'Rule cost must be a number' })
      .int('Rule cost must be an integer')
      .min(0, 'Rule cost cannot be negative'),
  ),
});

export type UpdateCreditRulesInput = z.infer<typeof updateCreditRulesSchema>;
