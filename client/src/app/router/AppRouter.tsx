import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { GuestRoute } from '@/app/router/GuestRoute';
import { ProtectedRoute } from '@/app/router/ProtectedRoute';
import { AdminLayout } from '@/features/admin/layouts/AdminLayout';
import { UserLayout } from '@/features/dashboard/layouts/UserLayout';
import { Spinner } from '@/shared/ui';

const LandingPage = lazy(() => import('@/features/landing/pages/LandingPage'));
const AuthPage = lazy(() => import('@/features/auth/pages/AuthPage'));
const VerifyOtpPage = lazy(() => import('@/features/auth/pages/VerifyOtpPage'));
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'));
const ProfilePage = lazy(() => import('@/features/profile/pages/ProfilePage'));
const WorkspacePlaceholderPage = lazy(
  () => import('@/features/dashboard/pages/WorkspacePlaceholderPage'),
);
const AdminDashboardPage = lazy(() => import('@/features/admin/pages/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('@/features/admin/pages/AdminUsersPage'));
const AdminUserDetailPage = lazy(() => import('@/features/admin/pages/AdminUserDetailPage'));
const AdminCreditsPage = lazy(() => import('@/features/credits/pages/AdminCreditsPage'));
const AdminCreditConfigPage = lazy(() => import('@/features/credits/pages/AdminCreditConfigPage'));
const CreditsPage = lazy(() => import('@/features/credits/pages/CreditsPage'));
const BuyCreditsPage = lazy(() => import('@/features/credits/pages/BuyCreditsPage'));
const DesignSystemPage = lazy(() => import('@/features/design-system/pages/DesignSystemPage'));

function RouteFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-bg-app text-primary-500">
      <Spinner size="lg" label="Loading page" />
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <AuthPage defaultMode="login" />
              </GuestRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <GuestRoute>
                <AuthPage defaultMode="signup" />
              </GuestRoute>
            }
          />
          <Route
            path="/verify-otp"
            element={
              <GuestRoute>
                <VerifyOtpPage />
              </GuestRoute>
            }
          />
          <Route
            path="/reset-password"
            element={
              <GuestRoute>
                <ResetPasswordPage />
              </GuestRoute>
            }
          />

          <Route
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route
              path="/my-tests"
              element={
                <WorkspacePlaceholderPage
                  title="My Tests"
                  description="Your saved and generated quizzes will appear here."
                />
              }
            />
            <Route
              path="/attempts"
              element={
                <WorkspacePlaceholderPage
                  title="Attempts"
                  description="Review your past quiz attempts, scores, and AI explanations."
                />
              }
            />
            <Route
              path="/create-quiz"
              element={
                <WorkspacePlaceholderPage
                  title="Create Quiz"
                  description="Generate an AI-powered quiz from text, documents, or topics."
                />
              }
            />
            <Route
              path="/live/join"
              element={
                <WorkspacePlaceholderPage
                  title="Join Live Quiz"
                  description="Enter a room code to join a live multiplayer quiz session."
                />
              }
            />
            <Route
              path="/live/host"
              element={
                <WorkspacePlaceholderPage
                  title="Host Live Quiz"
                  description="Launch and host a real-time quiz session for participants."
                />
              }
            />
            <Route path="/credits" element={<CreditsPage />} />
            <Route path="/credits/buy" element={<BuyCreditsPage />} />
          </Route>

          <Route
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />
            <Route path="/admin/users/:userId" element={<AdminUserDetailPage />} />
            <Route path="/admin/credits" element={<AdminCreditsPage />} />
            <Route path="/admin/credits/config" element={<AdminCreditConfigPage />} />
            <Route
              path="/admin/ai-gateway"
              element={
                <WorkspacePlaceholderPage
                  title="AI Gateway & Cost"
                  description="Track LLM provider latency, token usage, and inference costs."
                  backTo="/admin/dashboard"
                  backLabel="Back to Overview"
                />
              }
            />
            <Route
              path="/admin/settings"
              element={
                <WorkspacePlaceholderPage
                  title="System Settings"
                  description="Configure global platform defaults, rate limits, and feature flags."
                  backTo="/admin/dashboard"
                  backLabel="Back to Overview"
                />
              }
            />
          </Route>

          <Route path="/design-system" element={<DesignSystemPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
