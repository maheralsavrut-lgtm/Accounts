import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function FullScreenLoading() {
  return (
    <div className="flex-1 flex items-center justify-center py-24">
      <Loader2 className="w-6 h-6 animate-spin text-[#2563EB]" />
    </div>
  );
}

export function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { user, authReady, requiresVerification } = useAuth();
  const location = useLocation();

  if (!authReady) return <FullScreenLoading />;

  if (user) {
    if (requiresVerification) {
      return <Navigate to="/verify-email" replace />;
    }
    const from = (location.state as { from?: string } | null)?.from;
    const destination = from && from !== '/' ? from : '/dashboard';
    return <Navigate to={destination} replace />;
  }

  return <>{children}</>;
}

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, authReady, requiresVerification } = useAuth();
  const location = useLocation();

  if (!authReady) return <FullScreenLoading />;

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (requiresVerification && location.pathname !== '/verify-email') {
    return <Navigate to="/verify-email" replace />;
  }

  return <>{children}</>;
}

export function VerificationRoute({ children }: { children: React.ReactNode }) {
  const { user, authReady, requiresVerification } = useAuth();

  if (!authReady) return <FullScreenLoading />;

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!requiresVerification) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
