import { ChangePasswordSection } from '@/features/profile/components/ChangePasswordSection';
import { ProfileDetailsSection } from '@/features/profile/components/ProfileDetailsSection';
import { useProfile } from '@/features/profile/hooks/useProfile';

export default function ProfilePage() {
  const {
    profile,
    isLoading,
    loadError,
    refetch,
    saveProfile,
    isUpdating,
    updateError,
    updateSuccess,
    clearUpdateFeedback,
  } = useProfile();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-sm text-text-secondary">
          View and update your personal details, or change your password.
        </p>
      </div>

      <ProfileDetailsSection
        profile={profile}
        isLoading={isLoading}
        loadError={loadError}
        onRetry={refetch}
        onSave={saveProfile}
        isUpdating={isUpdating}
        updateError={updateError}
        updateSuccess={updateSuccess}
        onClearFeedback={clearUpdateFeedback}
      />

      <ChangePasswordSection />
    </div>
  );
}
