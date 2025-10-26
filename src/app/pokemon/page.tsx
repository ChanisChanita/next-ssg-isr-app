import { fetchPokemonList } from "@/lib/pokemon-api";
import { PokemonList } from "@/components/pokemon/PokemonList";

export default async function PokemonPage() {
  // Usar el cliente de API en lugar del fetch directo
  const pokemons = await fetchPokemonList();

  return (
    <PokemonList 
      pokemons={pokemons} 
      title="Lista de Pokémons (ISR)" 
    />
  );
}
