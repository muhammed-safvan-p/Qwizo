import { Users } from 'lucide-react';
import { useAuth } from '@/shared/hooks/useAuth';
import {
  Avatar,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui';

export default function AdminDashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-sm text-text-secondary">
          Manage platform users, credits, AI gateway, and system settings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar src={user.avatarUrl ?? undefined} alt={user.name} size="lg" />
              <div>
                <CardTitle>{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-sm text-text-secondary">
            <span>Role:</span>
            <Badge variant="primary">{user.role}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-md bg-primary-50 text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
                <Users className="size-5" strokeWidth={2} />
              </span>
              <div>
                <CardTitle>Users & Accounts</CardTitle>
                <CardDescription>Ready to connect to GET /api/admin/users</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-text-muted">
            View, search, and manage learner accounts from this console.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
