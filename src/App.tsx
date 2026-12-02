/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  ProtectedRoute,
  PublicOnlyRoute,
  VerificationRoute,
} from './components/RouteGuards';
import { AuthProvider } from './context/AuthContext';
import { I18nProvider } from './context/I18nContext';
import { DashboardPage } from './pages/DashboardPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { PublicProfilePage } from './pages/PublicProfilePage';
import { RegisterPage } from './pages/RegisterPage';
import { SecuritySettingsPage } from './pages/SecuritySettingsPage';
import { SignInPage } from './pages/SignInPage';
import { SupportPage } from './pages/SupportPage';
import { TermsOfUsePage } from './pages/TermsOfUsePage';
import { UsernameSettingsPage } from './pages/UsernameSettingsPage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';

export default function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppShell>
              <Routes>
                {/* Root homepage is strictly Sign In for visitors, Dashboard for authenticated users */}
                <Route
                  path="/"
                  element={
                    <PublicOnlyRoute>
                      <SignInPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route
                  path="/register"
                  element={
                    <PublicOnlyRoute>
                      <RegisterPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route
                  path="/forgot-password"
                  element={
                    <PublicOnlyRoute>
                      <ForgotPasswordPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route
                  path="/verify-email"
                  element={
                    <VerificationRoute>
                      <VerifyEmailPage />
                    </VerificationRoute>
                  }
                />

                {/* Authenticated Account Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings"
                  element={<Navigate to="/settings/profile" replace />}
                />
                <Route
                  path="/settings/profile"
                  element={
                    <ProtectedRoute>
                      <ProfileSettingsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings/username"
                  element={
                    <ProtectedRoute>
                      <UsernameSettingsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings/security"
                  element={
                    <ProtectedRoute>
                      <SecuritySettingsPage />
                    </ProtectedRoute>
                  }
                />

                {/* Public Legal & Support Routes */}
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-of-use" element={<TermsOfUsePage />} />
                <Route path="/support" element={<SupportPage />} />

                {/* Reserved System Paths explicitly prevented from resolving as usernames */}
                <Route path="/login" element={<Navigate to="/" replace />} />
                <Route path="/logout" element={<Navigate to="/" replace />} />
                <Route path="/api/*" element={<NotFoundPage />} />
                <Route path="/admin/*" element={<NotFoundPage />} />
                <Route path="/assets/*" element={<NotFoundPage />} />

                {/* Public Profile URL: https://accounts.bbtech.cloud/{username} */}
                <Route path="/:username" element={<PublicProfilePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AppShell>
          </BrowserRouter>
        </AuthProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}
