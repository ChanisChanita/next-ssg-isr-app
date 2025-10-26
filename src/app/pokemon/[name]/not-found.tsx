import { IoGameController, IoListOutline, IoHomeOutline } from 'react-icons/io5';
import { NotFoundCard } from '@/components/common/NotFoundCard';
import Link from 'next/link';

export default function PokemonDetailNotFound() {
  const suggestions = (
    <div className="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-800">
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
  );

  const examples = (
    <div className="p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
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
  );

  return (
    <NotFoundCard
      title="Pokémon no encontrado"
      description="Este Pokémon no existe en nuestra Pokédex"
      subtitle="Verifica el nombre o explora nuestra lista completa"
      icon={<IoGameController className="text-purple-500" />}
      theme="pokemon"
      suggestions={suggestions}
      examples={examples}
      primaryAction={{
        href: '/pokemon',
        label: 'Ver todos los Pokémon',
        icon: <IoListOutline className="text-lg" />
      }}
      secondaryAction={{
        href: '/',
        label: 'Ir al inicio',
        icon: <IoHomeOutline className="text-lg" />
      }}
      footerInfo="Pokédex Kanto (1-151) • PokéAPI"
    />
  );
}