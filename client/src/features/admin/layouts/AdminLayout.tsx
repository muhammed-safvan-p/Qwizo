import { Shield } from 'lucide-react';
import { ADMIN_NAV_SECTIONS } from '@/features/admin/config/adminNav';
import { WorkspaceLayout } from '@/shared/components/workspace/WorkspaceLayout';
import { Badge } from '@/shared/ui';

export function AdminLayout() {
  return (
    <WorkspaceLayout
      homeTo="/admin/dashboard"
      profileTo="/admin/settings"
      workspaceLabel="Admin Console"
      sections={ADMIN_NAV_SECTIONS}
      headerBadge={
        <Badge variant="primary" className="gap-1">
          <Shield className="size-3" strokeWidth={2} />
          Admin
        </Badge>
      }
    />
  );
}
