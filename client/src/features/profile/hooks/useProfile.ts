import { useEffect, useState } from 'react';
import type { AuthUser } from '@/features/auth/types/auth.types';
import { profileApi } from '@/features/profile/api/profileApi';
import type { UpdateProfileRequest } from '@/features/profile/types/profile.types';
import { ApiClientError, type ApiFieldError } from '@/shared/api/apiError';
import { useAuth } from '@/shared/hooks/useAuth';

export function useProfile() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState<AuthUser | null>(user);
  const [reloadCount, setReloadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    profileApi
      .getProfile()
      .then((response) => {
        if (cancelled) return;
        setProfile(response.data.profile);
        updateUser(response.data.profile);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiClientError) {
          setLoadError(error.message);
        } else {
          setLoadError('Failed to load profile.');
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
  }, [reloadCount, updateUser]);

  const refetch = () => {
    setIsLoading(true);
    setLoadError(null);
    setReloadCount((prev) => prev + 1);
  };

  const saveProfile = async (
    payload: UpdateProfileRequest,
    onFieldError?: (fieldError: ApiFieldError) => void,
  ): Promise<AuthUser | null> => {
    setIsUpdating(true);
    setUpdateError(null);
    setUpdateSuccess(null);

    try {
      const response = await profileApi.updateProfile(payload);
      setProfile(response.data.profile);
      updateUser(response.data.profile);
      setUpdateSuccess(response.message || 'Profile updated successfully.');
      return response.data.profile;
    } catch (error) {
      if (error instanceof ApiClientError) {
        setUpdateError(error.message);
        error.details?.forEach((detail) => onFieldError?.(detail));
      } else {
        setUpdateError('Failed to update profile. Please try again.');
      }
      return null;
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    profile,
    isLoading,
    loadError,
    refetch,
    saveProfile,
    isUpdating,
    updateError,
    updateSuccess,
    clearUpdateFeedback: () => {
      setUpdateError(null);
      setUpdateSuccess(null);
    },
  };
}
