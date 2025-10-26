'use client';

import { useEffect } from 'react';
import { IoGameController, IoRefreshOutline, IoListOutline, IoWarningOutline } from 'react-icons/io5';
import Link from 'next/link';

interface PokemonErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PokemonError({ error, reset }: PokemonErrorProps) {
  useEffect(() => {
    console.error('Pokemon Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-950 dark:to-purple-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 text-center">
        <div className="mb-6">
          <div className="relative mb-4">
            <IoGameController className="mx-auto text-purple-500 dark:text-purple-400 text-6xl" />
            <IoWarningOutline className="absolute -top-2 -right-2 text-red-500 text-2xl bg-white dark:bg-gray-800 rounded-full p-1" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Error en la Pokédex
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            No pudimos cargar la información de los Pokémon
          </p>
        </div>

        {/* Posibles causas del error */}
        <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/30 rounded-lg border border-amber-200 dark:border-amber-800">
          <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2">
            Posibles causas:
          </h3>
          <ul className="text-xs text-amber-700 dark:text-amber-400 text-left space-y-1">
            <li>• Problemas de conexión con la PokéAPI</li>
            <li>• Error en el servidor de datos</li>
            <li>• Tiempo de espera agotado</li>
          </ul>
        </div>

        {/* Información del error en desarrollo */}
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
            className="w-full flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            <IoRefreshOutline className="text-lg" />
            Reintentar cargar Pokémon
          </button>

          <Link
            href="/pokemon"
            className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            <IoListOutline className="text-lg" />
            Volver a la lista
          </Link>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            <IoGameController className="text-lg" />
            Ir al inicio
          </Link>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Estado de la PokéAPI: 
            <a 
              href="https://pokeapi.co/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-500 hover:text-purple-600 ml-1 underline"
            >
              Verificar servicio
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}