import { USER_NAV_SECTIONS } from '@/features/dashboard/config/userNav';
import { WorkspaceLayout } from '@/shared/components/workspace/WorkspaceLayout';
import { useAuth } from '@/shared/hooks/useAuth';

export function UserLayout() {
  const { user } = useAuth();
  const creditBalance = user?.credits?.balance ?? 0;

  return (
    <WorkspaceLayout
      homeTo="/dashboard"
      profileTo="/profile"
      workspaceLabel="Individual Workspace"
      sections={USER_NAV_SECTIONS}
      badgeValues={{ credits: creditBalance }}
    />
  );
}
