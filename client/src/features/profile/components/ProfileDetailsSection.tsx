import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import type { AuthUser } from '@/features/auth/types/auth.types';
import {
  updateProfileSchema,
  type UpdateProfileFormValues,
} from '@/features/profile/schemas/profile.schema';
import type { UpdateProfileRequest } from '@/features/profile/types/profile.types';
import type { ApiFieldError } from '@/shared/api/apiError';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Skeleton,
} from '@/shared/ui';

export interface ProfileDetailsSectionProps {
  profile: AuthUser | null;
  isLoading: boolean;
  loadError: string | null;
  onRetry: () => void;
  onSave: (
    payload: UpdateProfileRequest,
    onFieldError?: (fieldError: ApiFieldError) => void,
  ) => Promise<AuthUser | null>;
  isUpdating: boolean;
  updateError: string | null;
  updateSuccess: string | null;
  onClearFeedback: () => void;
}

const SERVER_FIELDS = new Set<keyof UpdateProfileFormValues>(['fullName' /* , 'avatarUrl' */]);

export function ProfileDetailsSection({
  profile,
  isLoading,
  loadError,
  onRetry,
  onSave,
  isUpdating,
  updateError,
  updateSuccess,
  onClearFeedback,
}: ProfileDetailsSectionProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<UpdateProfileFormValues>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      fullName: profile?.name ?? '',
      // avatarUrl: profile?.avatarUrl ?? '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        fullName: profile.name,
        // avatarUrl: profile.avatarUrl ?? '',
      });
    }
  }, [profile, reset]);

  // const watchedAvatarUrl = useWatch({ control, name: 'avatarUrl' });
  const watchedName = useWatch({ control, name: 'fullName' });

  const onSubmit = async (data: UpdateProfileFormValues) => {
    onClearFeedback();
    // const nextAvatarUrl = data.avatarUrl.trim() ? data.avatarUrl.trim() : null;

    const updated = await onSave(
      {
        fullName: data.fullName,
        // avatarUrl: nextAvatarUrl,
      },
      ({ path, message }) => {
        if (SERVER_FIELDS.has(path as keyof UpdateProfileFormValues)) {
          setError(path as keyof UpdateProfileFormValues, {
            type: 'server',
            message,
          });
        }
      },
    );

    if (updated) {
      reset({
        fullName: updated.name,
        // avatarUrl: updated.avatarUrl ?? '',
      });
    }
  };

  if (isLoading && !profile) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-pill" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (loadError && !profile) {
    return (
      <Card>
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
            {loadError}
          </span>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  if (!profile) return null;

  const creditBalance = profile.credits?.balance ?? 0;
  const memberSince = new Date(profile.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <Avatar
              src={profile.avatarUrl || undefined}
              alt={watchedName || profile.name}
              size="lg"
            />
            <div>
              <CardTitle>{profile.name}</CardTitle>
              <CardDescription>{profile.email}</CardDescription>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">{profile.role}</Badge>
            <Badge variant="primary" className="gap-1.5">
              <Sparkles className="size-3.5" strokeWidth={2} />
              {creditBalance} AI credits
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5 border-t border-border-default pt-5">
        {updateError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            <span>{updateError}</span>
          </div>
        )}

        {updateSuccess && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-md border border-success-500/30 bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            <span>{updateSuccess}</span>
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              type="text"
              placeholder="Your full name"
              error={errors.fullName?.message}
              {...register('fullName')}
            />

            <Input
              label="Email Address"
              type="email"
              value={profile.email}
              disabled
              hint={`Member since ${memberSince}`}
            />
          </div>

          {/* <Input
            label="Avatar URL"
            type="url"
            placeholder="https://example.com/avatar.png"
            hint="Leave empty to use your initials avatar."
            error={errors.avatarUrl?.message}
            {...register('avatarUrl')}
          /> */}

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={!isDirty} isLoading={isSubmitting || isUpdating}>
              Save Changes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
