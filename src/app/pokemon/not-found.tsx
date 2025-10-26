'use client';

import Link from 'next/link';
import { IoGameController, IoListOutline, IoSearchOutline, IoHomeOutline } from 'react-icons/io5';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function PokemonNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full text-center">
        <Card className="p-8 bg-white dark:bg-gray-800 shadow-2xl">
          {/* Pokeball y 404 */}
          <div className="mb-8">
            <div className="relative mb-6">
              <div className="text-7xl font-bold text-purple-200 dark:text-purple-700 select-none">
                404
              </div>
              <IoGameController className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl text-purple-500" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Pokémon no encontrado
            </h1>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-2">
              Este Pokémon no existe en nuestra Pokédex
            </p>
            
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Verifica el nombre o explora nuestra lista completa
            </p>
          </div>

          {/* Información útil para Pokemon */}
          <div className="mb-8 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-800">
            <h3 className="text-sm font-semibold text-purple-800 dark:text-purple-300 mb-2">
              💡 Consejos de búsqueda:
            </h3>
            <ul className="text-sm text-purple-700 dark:text-purple-400 text-left space-y-1">
              <li>• Usa nombres en inglés: "pikachu", "charizard"</li>
              <li>• Nombres en minúsculas funcionan mejor</li>
              <li>• Solo tenemos los primeros 151 Pokémon (Kanto)</li>
              <li>• También puedes usar números: "/pokemon/25" (Pikachu)</li>
            </ul>
          </div>

          {/* Ejemplos de Pokemon válidos */}
          <div className="mb-8 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
              🎯 Pokémon populares:
            </h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {['pikachu', 'charizard', 'blastoise', 'venusaur', 'mewtwo'].map((pokemon) => (
                <Link
                  key={pokemon}
                  href={`/pokemon/${pokemon}`}
                  className="text-xs bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 px-2 py-1 rounded-full hover:bg-green-200 dark:hover:bg-green-700 transition-colors capitalize"
                >
                  {pokemon}
                </Link>
              ))}
            </div>
          </div>

          {/* Botones de navegación */}
          <div className="space-y-3">
            <Link href="/pokemon" className="block">
              <Button
                variant="primary"
                size="lg"
                className="w-full bg-purple-500 hover:bg-purple-600"
              >
                <IoListOutline className="text-lg" />
                Ver todos los Pokémon
              </Button>
            </Link>

            <Link href="/" className="block">
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
              >
                <IoHomeOutline className="text-lg" />
                Ir al inicio
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="md"
              className="w-full"
              onClick={() => window.history.back()}
            >
              <IoSearchOutline className="text-lg" />
              Intentar otra búsqueda
            </Button>
          </div>

          {/* Footer info */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Pokédex Kanto (1-151) • PokéAPI
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}