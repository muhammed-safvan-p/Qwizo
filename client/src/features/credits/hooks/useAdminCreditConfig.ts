import { useEffect, useState } from 'react';
import type { ApiSuccessResponse } from '@/features/auth/types/auth.types';
import { adminCreditApi } from '@/features/credits/api/adminCreditApi';
import type {
  CreditConfig,
  GetCreditConfigResponseData,
  UpdateCreditPacksRequest,
  UpdateCreditRulesRequest,
  UpdateSignupBonusRequest,
} from '@/features/credits/types/credit.types';
import { ApiClientError } from '@/shared/api/apiError';

export type CreditConfigSectionKey = 'signupBonus' | 'creditPacks' | 'creditRules';

export interface SectionMutationState {
  isSaving: boolean;
  errorMessage: string | null;
  successMessage: string | null;
}

const INITIAL_SECTION_STATE: SectionMutationState = {
  isSaving: false,
  errorMessage: null,
  successMessage: null,
};

export function useAdminCreditConfig() {
  const [creditConfig, setCreditConfig] = useState<CreditConfig | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sectionStates, setSectionStates] = useState<
    Record<CreditConfigSectionKey, SectionMutationState>
  >({
    signupBonus: INITIAL_SECTION_STATE,
    creditPacks: INITIAL_SECTION_STATE,
    creditRules: INITIAL_SECTION_STATE,
  });

  useEffect(() => {
    let cancelled = false;

    adminCreditApi
      .getCreditConfig()
      .then((response) => {
        if (cancelled) return;
        setCreditConfig(response.data.creditConfig);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiClientError) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Failed to load credit configuration.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [reloadCount]);

  const refetch = () => {
    setIsLoading(true);
    setReloadCount((prev) => prev + 1);
  };

  const clearSectionFeedback = (section: CreditConfigSectionKey) => {
    setSectionStates((prev) => {
      if (!prev[section].errorMessage && !prev[section].successMessage) return prev;
      return {
        ...prev,
        [section]: { ...prev[section], errorMessage: null, successMessage: null },
      };
    });
  };

  const runSectionMutation = async (
    section: CreditConfigSectionKey,
    request: () => Promise<ApiSuccessResponse<GetCreditConfigResponseData>>,
    defaultSuccessMessage: string,
    defaultErrorMessage: string,
  ): Promise<CreditConfig | null> => {
    setSectionStates((prev) => ({
      ...prev,
      [section]: { isSaving: true, errorMessage: null, successMessage: null },
    }));

    try {
      const response = await request();
      const updated = response.data.creditConfig;
      setCreditConfig(updated);
      setSectionStates((prev) => ({
        ...prev,
        [section]: {
          isSaving: false,
          errorMessage: null,
          successMessage: response.message || defaultSuccessMessage,
        },
      }));
      return updated;
    } catch (error: unknown) {
      const message = error instanceof ApiClientError ? error.message : defaultErrorMessage;
      setSectionStates((prev) => ({
        ...prev,
        [section]: {
          isSaving: false,
          errorMessage: message,
          successMessage: null,
        },
      }));
      return null;
    }
  };

  const updateSignupBonus = (payload: UpdateSignupBonusRequest) =>
    runSectionMutation(
      'signupBonus',
      () => adminCreditApi.updateSignupBonus(payload),
      'Signup bonus updated successfully.',
      'Failed to update signup bonus.',
    );

  const updateCreditPacks = (payload: UpdateCreditPacksRequest) =>
    runSectionMutation(
      'creditPacks',
      () => adminCreditApi.updateCreditPacks(payload),
      'Credit packs updated successfully.',
      'Failed to update credit packs.',
    );

  const updateCreditRules = (payload: UpdateCreditRulesRequest) =>
    runSectionMutation(
      'creditRules',
      () => adminCreditApi.updateCreditRules(payload),
      'Credit rules updated successfully.',
      'Failed to update credit rules.',
    );

  return {
    creditConfig,
    isLoading,
    errorMessage,
    refetch,
    sectionStates,
    clearSectionFeedback,
    updateSignupBonus,
    updateCreditPacks,
    updateCreditRules,
  };
}
