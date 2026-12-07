import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Package, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';
import { SectionFeedbackBanner } from '@/features/credits/components/SectionFeedbackBanner';
import type { SectionMutationState } from '@/features/credits/hooks/useAdminCreditConfig';
import {
  updateCreditPacksSchema,
  type UpdateCreditPacksFormValues,
} from '@/features/credits/schemas/creditConfig.schema';
import type {
  CreditConfig,
  CreditPackConfig,
  UpdateCreditPacksRequest,
} from '@/features/credits/types/credit.types';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  EmptyState,
  Input,
  Skeleton,
} from '@/shared/ui';

export interface CreditPacksSectionProps {
  creditPacks: CreditPackConfig[];
  isLoading: boolean;
  mutationState: SectionMutationState;
  onClearFeedback: () => void;
  onSave: (payload: UpdateCreditPacksRequest) => Promise<CreditConfig | null>;
}

function toFormValues(packs: CreditPackConfig[]): UpdateCreditPacksFormValues {
  return {
    creditPacks: packs.map((pack) => ({
      packId: pack.packId,
      name: pack.name,
      credits: pack.credits,
      priceINR: pack.priceINR,
      description: pack.description,
      isActive: pack.isActive,
    })),
  };
}

export function CreditPacksSection({
  creditPacks,
  isLoading,
  mutationState,
  onClearFeedback,
  onSave,
}: CreditPacksSectionProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateCreditPacksFormValues>({
    resolver: zodResolver(updateCreditPacksSchema),
    defaultValues: toFormValues(creditPacks),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'creditPacks',
  });

  const watchedPacks = useWatch({ control, name: 'creditPacks' });

  useEffect(() => {
    reset(toFormValues(creditPacks));
  }, [creditPacks, reset]);

  const handleAddPack = () => {
    onClearFeedback();
    append({
      packId: '',
      name: '',
      credits: 100,
      priceINR: 99,
      description: '',
      isActive: true,
    });
  };

  const onSubmit = async (values: UpdateCreditPacksFormValues) => {
    const payload: UpdateCreditPacksRequest = {
      creditPacks: values.creditPacks.map((pack) => ({
        packId: pack.packId.trim(),
        name: pack.name.trim(),
        credits: pack.credits,
        priceINR: pack.priceINR,
        description: pack.description.trim(),
        isActive: pack.isActive,
      })),
    };

    const updated = await onSave(payload);
    if (updated) {
      reset(toFormValues(updated.creditPacks));
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-col justify-between gap-3 border-b border-border-default pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Package className="size-4 text-primary-500" strokeWidth={2} />
            <CardTitle>Credit Packs</CardTitle>
          </div>
          <CardDescription>
            Configure purchasable credit bundles and their INR pricing.
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isLoading || mutationState.isSaving}
          onClick={handleAddPack}
          leftIcon={<Plus className="size-4" strokeWidth={2} />}
        >
          Add Pack
        </Button>
      </CardHeader>

      <CardContent className="pt-5">
        {isLoading ? (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <SectionFeedbackBanner
              errorMessage={mutationState.errorMessage}
              successMessage={mutationState.successMessage}
            />

            {fields.length === 0 ? (
              <EmptyState
                icon={<Package className="size-6" strokeWidth={2} />}
                title="No credit packs configured"
                description="Add a credit pack to make bundles available for purchase."
              />
            ) : (
              <div className="flex flex-col gap-4">
                {fields.map((field, index) => {
                  const packErrors = errors.creditPacks?.[index];
                  const priceINR = watchedPacks?.[index]?.priceINR ?? 0;
                  const computedPaise =
                    Number.isFinite(priceINR) && priceINR > 0 ? Math.round(priceINR * 100) : 0;

                  return (
                    <div
                      key={field.id}
                      className="flex flex-col gap-4 rounded-lg border border-border-default bg-bg-subtle/40 p-4"
                    >
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Input
                          label="Pack ID"
                          placeholder="e.g. starter_100"
                          error={packErrors?.packId?.message}
                          {...register(`creditPacks.${index}.packId`, {
                            onChange: onClearFeedback,
                          })}
                        />
                        <Input
                          label="Display Name"
                          placeholder="e.g. Starter Pack"
                          error={packErrors?.name?.message}
                          {...register(`creditPacks.${index}.name`, {
                            onChange: onClearFeedback,
                          })}
                        />
                        <Input
                          type="number"
                          min={1}
                          step={1}
                          label="Credits"
                          error={packErrors?.credits?.message}
                          {...register(`creditPacks.${index}.credits`, {
                            valueAsNumber: true,
                            onChange: onClearFeedback,
                          })}
                        />
                        <Input
                          type="number"
                          min={1}
                          step="any"
                          label="Price (INR)"
                          hint={`${computedPaise.toLocaleString()} paise`}
                          error={packErrors?.priceINR?.message}
                          {...register(`creditPacks.${index}.priceINR`, {
                            valueAsNumber: true,
                            onChange: onClearFeedback,
                          })}
                        />
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex-1">
                          <Input
                            label="Description"
                            placeholder="Short description shown to users"
                            error={packErrors?.description?.message}
                            {...register(`creditPacks.${index}.description`, {
                              onChange: onClearFeedback,
                            })}
                          />
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:pb-2">
                          <Checkbox
                            label="Active"
                            {...register(`creditPacks.${index}.isActive`, {
                              onChange: onClearFeedback,
                            })}
                          />

                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            disabled={mutationState.isSaving}
                            onClick={() => {
                              onClearFeedback();
                              remove(index);
                            }}
                            aria-label={`Remove pack ${index + 1}`}
                            leftIcon={<Trash2 className="size-4 text-danger-500" strokeWidth={2} />}
                          >
                            Remove
                          </Button>
                        </div>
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
                Save Packs
              </Button>
              {isDirty && (
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  disabled={mutationState.isSaving}
                  onClick={() => {
                    onClearFeedback();
                    reset(toFormValues(creditPacks));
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
