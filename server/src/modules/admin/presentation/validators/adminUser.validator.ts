import { z } from 'zod';

export const getUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().min(1).optional(),
  role: z.enum(['USER', 'ADMIN']).optional(),
  isSuspended: z
    .enum(['true', 'false'])
    .transform((val) => val === 'true')
    .optional(),
});

export const getUserParamsSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
});

export type GetUsersQueryInput = z.infer<typeof getUsersQuerySchema>;
export type GetUserParamsInput = z.infer<typeof getUserParamsSchema>;
