import { Sparkles } from 'lucide-react';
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

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  const creditBalance = user.credits?.balance ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">
          {getGreeting()}, {user.name}
        </h1>
        <p className="text-sm text-text-secondary">
          Welcome back to Qwizo. Ready to continue your learning journey?
        </p>
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Avatar src={user.avatarUrl ?? undefined} alt={user.name} size="lg" />
            <div>
              <CardTitle>{user.name}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <span>Role:</span>
            <Badge variant="neutral">{user.role}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span>Available Credits:</span>
            <Badge variant="primary" className="gap-1.5">
              <Sparkles className="size-3.5" strokeWidth={2} />
              {creditBalance}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
