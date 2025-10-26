import { SimplePokemon } from '@/types/pokemon';
import { PokemonCard } from './PokemonCard';
import { IoMdList } from 'react-icons/io';

interface PokemonListProps {
  pokemons: SimplePokemon[];
  title?: string;
}

export function PokemonList({ pokemons, title = 'Lista de Pokémons' }: PokemonListProps) {
  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-white text-left mb-12 drop-shadow-lg flex items-center gap-4">
          <IoMdList size={40} />
          {title}
        </h1>

        {/* Grid de Pokémon */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pokemons.map((pokemon, index) => (
            <PokemonCard
              key={pokemon.name}
              pokemon={pokemon}
              priority={index < 8} // Dar prioridad a los primeros 8 para mejor rendimiento
            />
          ))}
        </div>

        {/* Mensaje si no hay Pokémon */}
        {pokemons.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white text-xl">
              No se encontraron Pokémon
            </p>
          </div>
        )}
      </div>
    </div>
  );
}