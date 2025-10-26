import { IoGameController } from 'react-icons/io5';

export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <IoGameController className="text-6xl text-blue-500 dark:text-blue-400 animate-bounce mx-auto" />
          <div className="absolute inset-0 animate-ping">
            <IoGameController className="text-6xl text-blue-300 dark:text-blue-600 opacity-30 mx-auto" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          Cargando aplicación
        </h2>
        
        <div className="flex justify-center space-x-1 mb-4">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-75"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-150"></div>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          Preparando la mejor experiencia para ti...
        </p>
      </div>
    </div>
  );
}