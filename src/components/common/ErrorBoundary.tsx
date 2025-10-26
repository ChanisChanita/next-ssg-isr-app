'use client';

import { Component, ErrorInfo, ReactNode } from 'react';
import { IoWarningOutline, IoRefreshOutline } from 'react-icons/io5';
import { Button } from '@/components/ui/Button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  public render() {
    if (this.state.hasError) {
      // Renderizar fallback personalizado si se proporciona
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Fallback por defecto
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 text-center">
            <IoWarningOutline className="mx-auto text-red-500 text-6xl mb-4" />
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Algo salió mal
            </h2>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
              Ha ocurrido un error inesperado. Por favor, intenta nuevamente.
            </p>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800">
                <p className="text-red-700 dark:text-red-300 text-xs font-mono break-all">
                  {this.state.error.message}
                </p>
              </div>
            )}

            <Button
              variant="danger"
              onClick={this.handleReset}
              className="w-full"
            >
              <IoRefreshOutline />
              Intentar nuevamente
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}