import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { GuestRoute } from '@/app/router/GuestRoute';
import { ProtectedRoute } from '@/app/router/ProtectedRoute';
import { Spinner } from '@/shared/ui';

const LandingPage = lazy(() => import('@/features/landing/pages/LandingPage'));
const AuthPage = lazy(() => import('@/features/auth/pages/AuthPage'));
const VerifyOtpPage = lazy(() => import('@/features/auth/pages/VerifyOtpPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'));
const AdminDashboardPage = lazy(() => import('@/features/admin/pages/AdminDashboardPage'));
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
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/design-system" element={<DesignSystemPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
