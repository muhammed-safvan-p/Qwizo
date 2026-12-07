import { z } from 'zod';

export const updateSignupBonusSchema = z.object({
  signupBonusCredits: z
    .number({ error: 'Signup bonus credits must be a number' })
    .int('Signup bonus credits must be an integer')
    .min(0, 'Signup bonus credits cannot be negative'),
});

export type UpdateSignupBonusFormValues = z.infer<typeof updateSignupBonusSchema>;

export const creditPackFormItemSchema = z.object({
  packId: z.string().trim().min(1, 'Pack ID is required'),
  name: z.string().trim().min(1, 'Pack name is required'),
  credits: z
    .number({ error: 'Credits must be a number' })
    .int('Credits must be an integer')
    .min(1, 'Credits must be at least 1'),
  priceINR: z
    .number({ error: 'Price in INR must be a number' })
    .positive('Price in INR must be greater than 0'),
  description: z.string().trim(),
  isActive: z.boolean(),
});

export const updateCreditPacksSchema = z.object({
  creditPacks: z.array(creditPackFormItemSchema).superRefine((packs, ctx) => {
    const seen = new Map<string, number>();
    packs.forEach((pack, index) => {
      const normalized = pack.packId.trim();
      if (!normalized) return;
      const firstIndex = seen.get(normalized);
      if (firstIndex !== undefined) {
        ctx.addIssue({
          code: 'custom',
          message: 'Duplicate pack ID is not allowed',
          path: [index, 'packId'],
        });
      } else {
        seen.set(normalized, index);
      }
    });
  }),
});

export type UpdateCreditPacksFormValues = z.infer<typeof updateCreditPacksSchema>;

export const creditRuleFormItemSchema = z.object({
  key: z.string().trim().min(1, 'Rule key is required'),
  cost: z
    .number({ error: 'Rule cost must be a number' })
    .int('Rule cost must be an integer')
    .min(0, 'Rule cost cannot be negative'),
});

export const updateCreditRulesSchema = z.object({
  creditRules: z.array(creditRuleFormItemSchema).superRefine((rules, ctx) => {
    const seen = new Map<string, number>();
    rules.forEach((rule, index) => {
      const normalized = rule.key.trim();
      if (!normalized) return;
      const firstIndex = seen.get(normalized);
      if (firstIndex !== undefined) {
        ctx.addIssue({
          code: 'custom',
          message: 'Duplicate rule key is not allowed',
          path: [index, 'key'],
        });
      } else {
        seen.set(normalized, index);
      }
    });
  }),
});

export type UpdateCreditRulesFormValues = z.infer<typeof updateCreditRulesSchema>;
