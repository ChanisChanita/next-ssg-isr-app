import { IoGameController } from 'react-icons/io5';

export default function PokemonDetailLoading() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header skeleton */}
        <div className="text-center mb-8">
          <div className="h-12 bg-white/20 rounded-lg w-80 mx-auto mb-4 animate-pulse"></div>
          <div className="h-6 bg-white/10 rounded-lg w-24 mx-auto animate-pulse"></div>
        </div>

        {/* Pokemon Info Card skeleton */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 animate-pulse">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Imagen skeleton */}
            <div className="text-center">
              <div className="w-64 h-64 mx-auto bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            </div>

            {/* Información básica skeleton */}
            <div>
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg w-32 mb-4"></div>
              
              <div className="space-y-4">
                <div className="h-6 bg-gray-100 dark:bg-gray-600 rounded-lg w-full"></div>
                <div className="h-6 bg-gray-100 dark:bg-gray-600 rounded-lg w-full"></div>
                <div className="h-6 bg-gray-100 dark:bg-gray-600 rounded-lg w-3/4"></div>
              </div>
            </div>
          </div>

          {/* Estadísticas skeleton */}
          <div className="mt-8">
            <div className="h-7 bg-gray-200 dark:bg-gray-700 rounded-lg w-32 mb-4"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg"
                >
                  <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-20 mb-2"></div>
                  <div className="h-8 bg-gray-300 dark:bg-gray-500 rounded w-12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Loading message */}
        <div className="text-center mt-8">
          <div className="flex justify-center items-center gap-3 text-white">
            <IoGameController className="text-2xl animate-bounce" />
            <span className="text-lg font-medium">Cargando Pokémon...</span>
          </div>
        </div>
      </div>
    </div>
  );
}