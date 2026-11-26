import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button, Card } from '@/shared/ui';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Uncaught application error:', error, info.componentStack);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback) {
      return this.props.fallback;
    }

    return (
      <main className="grid min-h-screen place-items-center bg-bg-app p-4">
        <Card className="w-full max-w-md text-center">
          <div className="mx-auto mb-4 inline-flex size-12 items-center justify-center rounded-lg border border-border-default bg-bg-secondary text-danger-500">
            <AlertTriangle className="size-6" strokeWidth={2} />
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Something went wrong</h1>
          <p className="mt-2 text-sm text-text-muted">
            {this.state.error?.message ?? 'An unexpected error occurred. Please try again.'}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Reload page
            </Button>
            <Button
              onClick={this.handleReset}
              leftIcon={<RotateCcw className="size-4" strokeWidth={2} />}
            >
              Try again
            </Button>
          </div>
        </Card>
      </main>
    );
  }
}
