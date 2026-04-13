"use client";

import { Component, ReactNode } from "react";

type Props = {
  children: ReactNode;
  fallback?: ReactNode;       // custom fallback UI
  onReset?: () => void;       // optional reset callback
};

type State = {
  hasError: boolean;
  error: Error | null;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    error: null,
  };

  // Runs when a child throws — update state to trigger fallback UI
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  // Runs after the error is caught — good for logging
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
    // You could send this to a logging service like Sentry here
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) return this.props.fallback;

      // Default fallback UI
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-6xl mb-4">⚠️</span>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Something went wrong
          </h3>
          <p className="text-sm text-gray-400 max-w-xs mb-6">
            {this.state.error?.message ?? "An unexpected error occurred."}
          </p>
          <button
            onClick={this.handleReset}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}