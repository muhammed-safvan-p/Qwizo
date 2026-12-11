import { useEffect, useState } from 'react';
import { creditApi } from '@/features/credits/api/creditApi';
import type { CreditPackConfig } from '@/features/credits/types/credit.types';
import { ApiClientError } from '@/shared/api/apiError';

export function useCreditPacks() {
  const [packs, setPacks] = useState<CreditPackConfig[]>([]);
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    creditApi
      .getPacks()
      .then((response) => {
        if (cancelled) return;
        const activePacks = response.data.packs;
        setPacks(activePacks);
        setSelectedPackId((prev) => {
          if (prev && activePacks.some((pack) => pack.packId === prev)) {
            return prev;
          }
          if (activePacks.length >= 3) {
            return activePacks[1].packId;
          }
          return activePacks[0]?.packId ?? null;
        });
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiClientError) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Failed to load credit packs.');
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

  const selectedPack = packs.find((pack) => pack.packId === selectedPackId) ?? packs[0] ?? null;

  return {
    packs,
    selectedPack,
    setSelectedPackId,
    isLoading,
    errorMessage,
    refetch,
  };
}
