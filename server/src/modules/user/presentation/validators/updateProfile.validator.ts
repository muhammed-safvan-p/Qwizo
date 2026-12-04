import { z } from 'zod';
import { USER_MESSAGES } from '../../application/constants/userMessages';

export const updateProfileSchema = z
  .object({
    fullName: z
      .string()
      .min(2, 'Full name must be at least 2 characters long')
      .max(60, 'Full name cannot exceed 60 characters')
      .trim()
      .optional(),
    avatarUrl: z.string().url('Invalid avatar URL').nullable().optional(),
  })
  .refine((data) => data.fullName !== undefined || data.avatarUrl !== undefined, {
    message: USER_MESSAGES.AT_LEAST_ONE_PROFILE_FIELD,
  });

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
