import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Gift, RotateCcw, Save } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { SectionFeedbackBanner } from '@/features/credits/components/SectionFeedbackBanner';
import type { SectionMutationState } from '@/features/credits/hooks/useAdminCreditConfig';
import {
  updateSignupBonusSchema,
  type UpdateSignupBonusFormValues,
} from '@/features/credits/schemas/creditConfig.schema';
import type { CreditConfig, UpdateSignupBonusRequest } from '@/features/credits/types/credit.types';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Skeleton,
} from '@/shared/ui';

export interface SignupBonusSectionProps {
  signupBonusCredits: number;
  isLoading: boolean;
  mutationState: SectionMutationState;
  onClearFeedback: () => void;
  onSave: (payload: UpdateSignupBonusRequest) => Promise<CreditConfig | null>;
}

export function SignupBonusSection({
  signupBonusCredits,
  isLoading,
  mutationState,
  onClearFeedback,
  onSave,
}: SignupBonusSectionProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateSignupBonusFormValues>({
    resolver: zodResolver(updateSignupBonusSchema),
    defaultValues: { signupBonusCredits },
  });

  useEffect(() => {
    reset({ signupBonusCredits });
  }, [signupBonusCredits, reset]);

  const onSubmit = async (values: UpdateSignupBonusFormValues) => {
    const updated = await onSave({ signupBonusCredits: values.signupBonusCredits });
    if (updated) {
      reset({ signupBonusCredits: updated.signupBonusCredits });
    }
  };

  return (
    <Card>
      <CardHeader className="border-b border-border-default pb-4">
        <div className="flex items-center gap-2">
          <Gift className="size-4 text-primary-500" strokeWidth={2} />
          <CardTitle>Signup Bonus</CardTitle>
        </div>
        <CardDescription>
          Credits automatically granted to new learners when they register.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-5">
        {isLoading ? (
          <Skeleton className="h-11 w-full max-w-xs" />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <SectionFeedbackBanner
              errorMessage={mutationState.errorMessage}
              successMessage={mutationState.successMessage}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="w-full sm:max-w-xs">
                <Input
                  type="number"
                  min={0}
                  step={1}
                  label="Signup Bonus Credits"
                  error={errors.signupBonusCredits?.message}
                  {...register('signupBonusCredits', {
                    valueAsNumber: true,
                    onChange: onClearFeedback,
                  })}
                />
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="submit"
                  size="md"
                  disabled={!isDirty || mutationState.isSaving}
                  isLoading={mutationState.isSaving}
                  leftIcon={<Save className="size-4" strokeWidth={2} />}
                >
                  Save Bonus
                </Button>
                {isDirty && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    disabled={mutationState.isSaving}
                    onClick={() => {
                      onClearFeedback();
                      reset({ signupBonusCredits });
                    }}
                    leftIcon={<RotateCcw className="size-4" strokeWidth={2} />}
                  >
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
