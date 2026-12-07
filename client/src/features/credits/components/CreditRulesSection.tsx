import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, RotateCcw, Save, Scale, Trash2 } from 'lucide-react';
import { useFieldArray, useForm } from 'react-hook-form';
import { SectionFeedbackBanner } from '@/features/credits/components/SectionFeedbackBanner';
import type { SectionMutationState } from '@/features/credits/hooks/useAdminCreditConfig';
import {
  updateCreditRulesSchema,
  type UpdateCreditRulesFormValues,
} from '@/features/credits/schemas/creditConfig.schema';
import type { CreditConfig, UpdateCreditRulesRequest } from '@/features/credits/types/credit.types';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Skeleton,
} from '@/shared/ui';

export interface CreditRulesSectionProps {
  creditRules: Record<string, number>;
  isLoading: boolean;
  mutationState: SectionMutationState;
  onClearFeedback: () => void;
  onSave: (payload: UpdateCreditRulesRequest) => Promise<CreditConfig | null>;
}

function toFormValues(rules: Record<string, number>): UpdateCreditRulesFormValues {
  return {
    creditRules: Object.entries(rules).map(([key, cost]) => ({ key, cost })),
  };
}

export function CreditRulesSection({
  creditRules,
  isLoading,
  mutationState,
  onClearFeedback,
  onSave,
}: CreditRulesSectionProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateCreditRulesFormValues>({
    resolver: zodResolver(updateCreditRulesSchema),
    defaultValues: toFormValues(creditRules),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'creditRules',
  });

  useEffect(() => {
    reset(toFormValues(creditRules));
  }, [creditRules, reset]);

  const handleAddRule = () => {
    onClearFeedback();
    append({ key: '', cost: 1 });
  };

  const onSubmit = async (values: UpdateCreditRulesFormValues) => {
    const record: Record<string, number> = {};
    for (const rule of values.creditRules) {
      record[rule.key.trim()] = rule.cost;
    }

    const updated = await onSave({ creditRules: record });
    if (updated) {
      reset(toFormValues(updated.creditRules));
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-border-default pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="size-4 text-primary-500" strokeWidth={2} />
            <CardTitle>Credit Rules</CardTitle>
          </div>
          <CardDescription>
            Define credit costs per platform activity key (must be non-negative integers).
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isLoading || mutationState.isSaving}
          onClick={handleAddRule}
          leftIcon={<Plus className="size-4" strokeWidth={2} />}
        >
          Add Rule
        </Button>
      </CardHeader>

      <CardContent className="pt-5">
        {isLoading ? (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <SectionFeedbackBanner
              errorMessage={mutationState.errorMessage}
              successMessage={mutationState.successMessage}
            />

            {fields.length === 0 ? (
              <EmptyState
                icon={<Scale className="size-6" strokeWidth={2} />}
                title="No credit rules configured"
                description="Add an activity rule to define how many credits an action costs."
              />
            ) : (
              <div className="flex flex-col gap-3">
                {fields.map((field, index) => {
                  const ruleErrors = errors.creditRules?.[index];

                  return (
                    <div
                      key={field.id}
                      className="flex flex-col gap-3 rounded-lg border border-border-default bg-bg-subtle/40 p-3 sm:flex-row sm:items-start"
                    >
                      <div className="flex-1">
                        <Input
                          label="Activity Key"
                          placeholder="e.g. QUIZ_GENERATION"
                          error={ruleErrors?.key?.message}
                          {...register(`creditRules.${index}.key`, {
                            onChange: onClearFeedback,
                          })}
                        />
                      </div>

                      <div className="w-full sm:w-40">
                        <Input
                          type="number"
                          min={0}
                          step={1}
                          label="Credits"
                          error={ruleErrors?.cost?.message}
                          {...register(`creditRules.${index}.cost`, {
                            valueAsNumber: true,
                            onChange: onClearFeedback,
                          })}
                        />
                      </div>

                      <div className="flex items-center justify-end sm:pt-7">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          disabled={mutationState.isSaving}
                          onClick={() => {
                            onClearFeedback();
                            remove(index);
                          }}
                          aria-label={`Remove rule ${index + 1}`}
                          leftIcon={<Trash2 className="size-4 text-danger-500" strokeWidth={2} />}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button
                type="submit"
                size="md"
                disabled={!isDirty || mutationState.isSaving}
                isLoading={mutationState.isSaving}
                leftIcon={<Save className="size-4" strokeWidth={2} />}
              >
                Save Rules
              </Button>
              {isDirty && (
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  disabled={mutationState.isSaving}
                  onClick={() => {
                    onClearFeedback();
                    reset(toFormValues(creditRules));
                  }}
                  leftIcon={<RotateCcw className="size-4" strokeWidth={2} />}
                >
                  Reset
                </Button>
              )}
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
