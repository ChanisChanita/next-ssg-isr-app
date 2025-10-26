import { IoGameController } from 'react-icons/io5';

export default function PokemonLoading() {
  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header skeleton */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <IoGameController className="text-4xl text-purple-500 animate-pulse" />
            <div className="h-10 bg-purple-200 dark:bg-purple-800 rounded-lg w-80 animate-pulse"></div>
          </div>
        </div>

        {/* Cards skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 animate-pulse"
            >
              {/* Imagen skeleton */}
              <div className="w-32 h-32 mx-auto bg-gray-200 dark:bg-gray-700 rounded-full mb-4"></div>
              
              {/* Nombre skeleton */}
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg mb-2"></div>
              
              {/* Número skeleton */}
              <div className="h-4 bg-gray-100 dark:bg-gray-600 rounded-lg w-20 mx-auto"></div>
            </div>
          ))}
        </div>

        {/* Loading message */}
        <div className="text-center mt-12">
          <div className="flex justify-center items-center gap-3 text-purple-600 dark:text-purple-400">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
            <span className="text-lg font-medium">Cargando Pokémon...</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
            Conectando con la PokéAPI
          </p>
        </div>
      </div>
    </div>
  );
}