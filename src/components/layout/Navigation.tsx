import Link from 'next/link';
import { IoGameController, IoHomeOutline, IoListOutline } from 'react-icons/io5';
import { cn } from '@/lib/utils';

interface NavigationProps {
  className?: string;
  theme?: 'light' | 'dark' | 'pokemon';
}

export function Navigation({ className, theme = 'pokemon' }: NavigationProps) {
  const themes = {
    light: 'bg-white border-gray-200 text-gray-800',
    dark: 'bg-gray-900 border-gray-700 text-white',
    pokemon: 'bg-black bg-opacity-30 backdrop-blur-sm text-white',
  };

  return (
    <nav className={cn(
      'sticky top-0 z-50 border-b',
      themes[theme],
      className
    )}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold hover:text-purple-400 transition-colors"
          >
            <IoGameController size={30} />
            <span className="hidden sm:inline">Pokédex Next.js</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <IoHomeOutline size={20} />
              <span className="hidden sm:inline">Inicio</span>
            </Link>
            
            <Link
              href="/pokemon"
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <IoListOutline size={20} />
              <span className="hidden sm:inline">Pokédex</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}