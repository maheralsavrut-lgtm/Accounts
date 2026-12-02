import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#06070A] text-[#EEF1F6] p-6">
          <div className="max-w-md w-full rounded-xl border border-slate-800 bg-[#0C0E14] p-6 space-y-4">
            <h1 className="text-lg font-semibold text-white">BLACK BOX Accounts</h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Something went wrong while processing this request. Please reload the page and try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-[#2563EB] text-white hover:bg-[#3B82F6] transition-colors"
            >
              Return to Sign In
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
