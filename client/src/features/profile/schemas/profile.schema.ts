import { z } from 'zod';

export const updateProfileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters long')
    .max(60, 'Full name cannot exceed 60 characters'),
  // avatarUrl: z
  //   .string()
  //   .trim()
  //   .refine(
  //     (val) => val === '' || z.string().url().safeParse(val).success,
  //     'Please enter a valid URL',
  //   ),
});

export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>;
