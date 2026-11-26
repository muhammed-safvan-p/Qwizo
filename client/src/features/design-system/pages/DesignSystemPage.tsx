import { BookOpen, Moon, Plus, Search, Sparkles, Sun } from 'lucide-react';
import { useTheme } from '@/shared/hooks/useTheme';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Progress,
  Skeleton,
  Textarea,
} from '@/shared/ui';

export default function DesignSystemPage() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg-app text-text-primary">
      <header className="sticky top-0 z-10 h-16 border-b border-border-default bg-bg-app/95 backdrop-blur-xs">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </div>
            <span className="text-lg font-semibold tracking-tight">Qwizo</span>
            <Badge variant="primary">Design System v1.0</Badge>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={toggleTheme}
            leftIcon={
              resolvedTheme === 'dark' ? (
                <Sun className="size-4" strokeWidth={2} />
              ) : (
                <Moon className="size-4" strokeWidth={2} />
              )
            }
          >
            {resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1280px] flex-col gap-16 px-4 py-12 md:px-6">
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="info">Foundation</Badge>
            <span className="text-xs text-text-muted">8pt grid · Inter · WCAG AA</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-[40px]">Qwizo Design System</h1>
          <p className="max-w-2xl text-base text-text-secondary">
            Minimal, fast, accessible UI primitives built for schools, universities, and
            learners—with dedicated Light and Dark tokens.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>
                Primary, secondary, ghost, danger, and success variants across 36px, 44px, and 52px
                heights.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button leftIcon={<Plus className="size-4" strokeWidth={2} />}>Create Quiz</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Delete</Button>
                <Button variant="success">Publish</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small (36px)</Button>
                <Button size="md">Medium (44px)</Button>
                <Button size="lg">Large (52px)</Button>
                <Button isLoading>Saving</Button>
                <Button disabled>Disabled</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inputs & Form Controls</CardTitle>
              <CardDescription>
                44px height, 10px radius, Primary 500 focus ring, and Danger 500 validation state.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Input
                label="Quiz title"
                placeholder="e.g. Linear Algebra Midterm"
                leftIcon={<Search className="size-4" strokeWidth={2} />}
                hint="Visible to students in your organization."
              />
              <Input
                label="Access code"
                defaultValue="12"
                error="Access code must be at least 6 characters."
              />
              <Textarea
                label="Description"
                placeholder="Brief instructions for participants..."
                rows={3}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Badges, Avatars & Progress</CardTitle>
              <CardDescription>
                Semantic status indicators and learner profile primitives.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="neutral">Draft</Badge>
                <Badge variant="primary">AI Generated</Badge>
                <Badge variant="success">Published</Badge>
                <Badge variant="warning">Scheduled</Badge>
                <Badge variant="danger">Closed</Badge>
                <Badge variant="info">Live</Badge>
              </div>

              <div className="flex items-center gap-3">
                <Avatar alt="Muhammed Safvan" size="sm" />
                <Avatar alt="Muhammed Safvan" size="md" />
                <Avatar alt="Qwizo Admin" size="lg" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-2.5 w-20" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Progress value={72} label="Quiz completion" />
                <Progress value={100} variant="success" label="Grading complete" />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm">
                Reset
              </Button>
              <Button size="sm" leftIcon={<Sparkles className="size-4" strokeWidth={2} />}>
                Generate with AI
              </Button>
            </CardFooter>
          </Card>

          <EmptyState
            icon={<BookOpen className="size-6" strokeWidth={2} />}
            title="No quizzes created yet"
            description="Create your first quiz manually or generate questions from your course notes with AI."
            action={
              <Button leftIcon={<Plus className="size-4" strokeWidth={2} />}>New Quiz</Button>
            }
          />
        </section>
      </main>
    </div>
  );
}
