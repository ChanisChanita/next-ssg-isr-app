'use client';

import Link from 'next/link';
import { IoHomeOutline, IoSearchOutline, IoGameController, IoArrowBackOutline } from 'react-icons/io5';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-lg w-full text-center">
        <Card className="p-8 bg-white dark:bg-gray-800 shadow-2xl">
          {/* Icono y número 404 */}
          <div className="mb-8">
            <div className="relative mb-6">
              <div className="text-8xl font-bold text-gray-200 dark:text-gray-700 select-none">
                404
              </div>
              <IoSearchOutline className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl text-gray-400" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Página no encontrada
            </h1>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-2">
              La página que buscas no existe o ha sido movida
            </p>
            
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Verifica la URL o usa la navegación para encontrar lo que necesitas
            </p>
          </div>

          {/* Sugerencias útiles */}
          <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
              Páginas disponibles:
            </h3>
            <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
              <li>• <Link href="/" className="hover:underline">Página principal</Link></li>
              <li>• <Link href="/pokemon" className="hover:underline">Lista de Pokémon</Link></li>
              <li>• <Link href="/pokemon/pikachu" className="hover:underline">Ejemplo: Pikachu</Link></li>
            </ul>
          </div>

          {/* Botones de navegación */}
          <div className="space-y-3">
            <Link href="/" className="block">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
              >
                <IoHomeOutline className="text-lg" />
                Ir al inicio
              </Button>
            </Link>

            <Link href="/pokemon" className="block">
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
              >
                <IoGameController className="text-lg" />
                Ver Pokédex
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="md"
              className="w-full"
              onClick={() => window.history.back()}
            >
              <IoArrowBackOutline className="text-lg" />
              Volver atrás
            </Button>
          </div>

          {/* Footer info */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Error 404 - Recurso no encontrado
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}