'use client';

import { useEffect } from 'react';
import { IoWarningOutline, IoRefreshOutline, IoHomeOutline } from 'react-icons/io5';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log del error para debugging
    console.error('Global Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 text-center">
        <div className="mb-6">
          <IoWarningOutline className="mx-auto text-red-500 dark:text-red-400 text-6xl mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            ¡Oops! Algo salió mal
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Ha ocurrido un error inesperado en la aplicación
          </p>
        </div>

        {/* Información del error (solo en desarrollo) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800">
            <p className="text-red-700 dark:text-red-300 text-xs font-mono break-all">
              {error.message}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={reset}
            className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            <IoRefreshOutline className="text-lg" />
            Intentar de nuevo
          </button>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            <IoHomeOutline className="text-lg" />
            Volver al inicio
          </Link>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Si el problema persiste, por favor contacta al soporte técnico
          </p>
        </div>
      </div>
    </div>
  );
}