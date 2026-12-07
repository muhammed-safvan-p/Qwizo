import { z } from 'zod';

const emptyToUndefined = (val: unknown): unknown =>
  typeof val === 'string' && val.trim() === '' ? undefined : val;

export const getUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.preprocess(emptyToUndefined, z.string().trim().min(1).optional()),
  isSuspended: z.preprocess(
    emptyToUndefined,
    z
      .enum(['true', 'false'])
      .transform((val) => val === 'true')
      .optional(),
  ),
});

export const getUserParamsSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
});

export const updateUserStatusSchema = z.object({
  isSuspended: z.boolean(),
});

export type GetUsersQueryInput = z.infer<typeof getUsersQuerySchema>;
export type GetUserParamsInput = z.infer<typeof getUserParamsSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
