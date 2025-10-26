import { Pokemon, PokemonListResponse, SimplePokemon } from '@/types/pokemon';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';

// Cliente para la PokéAPI
export class PokemonApiClient {
  private static instance: PokemonApiClient;
  private baseUrl = 'https://pokeapi.co/api/v2';

  private constructor() {}

  static getInstance(): PokemonApiClient {
    if (!PokemonApiClient.instance) {
      PokemonApiClient.instance = new PokemonApiClient();
    }
    return PokemonApiClient.instance;
  }

  // Método base para hacer requests
  private async fetchWithTimeout(url: string, timeout = API_CONFIG.requestTimeout): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout - La solicitud tardó demasiado');
      }
      throw error;
    }
  }

  // Obtener lista de Pokémon
  async getPokemonList(limit = API_CONFIG.defaultLimit, offset = 0): Promise<SimplePokemon[]> {
    try {
      const url = `${API_ENDPOINTS.pokemonList}?limit=${limit}&offset=${offset}`;
      const response = await fetch(url, {
        next: { revalidate: API_CONFIG.revalidateInterval }, // ISR configurado
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: PokemonListResponse = await response.json();

      return data.results.map((pokemon, index) => ({
        name: pokemon.name,
        id: offset + index + 1,
      }));
    } catch (error) {
      console.error('Error fetching Pokemon list:', error);
      throw new Error('No se pudo cargar la lista de Pokémon');
    }
  }

  // Obtener un Pokémon específico
  async getPokemon(nameOrId: string | number): Promise<Pokemon> {
    try {
      const url = API_ENDPOINTS.pokemon(nameOrId);
      const response = await this.fetchWithTimeout(url);
      const pokemon: Pokemon = await response.json();
      return pokemon;
    } catch (error) {
      console.error(`Error fetching Pokemon ${nameOrId}:`, error);
      throw new Error(`No se pudo cargar la información de ${nameOrId}`);
    }
  }

  // Obtener múltiples Pokémon por IDs
  async getMultiplePokemon(ids: number[]): Promise<Pokemon[]> {
    try {
      const promises = ids.map(id => this.getPokemon(id));
      const results = await Promise.allSettled(promises);
      
      return results
        .filter((result): result is PromiseFulfilledResult<Pokemon> => result.status === 'fulfilled')
        .map(result => result.value);
    } catch (error) {
      console.error('Error fetching multiple Pokemon:', error);
      throw new Error('No se pudieron cargar algunos Pokémon');
    }
  }

  // Buscar Pokémon por nombre (búsqueda local)
  async searchPokemon(query: string, pokemonList: SimplePokemon[]): Promise<SimplePokemon[]> {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) return pokemonList;

    return pokemonList.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchTerm) ||
      pokemon.id.toString().includes(searchTerm)
    );
  }
}

// Funciones de conveniencia para usar con Next.js
export const pokemonApi = PokemonApiClient.getInstance();

// Función para usar en getStaticProps/getServerSideProps
export async function fetchPokemonList(limit = API_CONFIG.defaultLimit, offset = 0): Promise<SimplePokemon[]> {
  return pokemonApi.getPokemonList(limit, offset);
}

// Función para usar en páginas dinámicas
export async function fetchPokemon(nameOrId: string | number): Promise<Pokemon> {
  return pokemonApi.getPokemon(nameOrId);
}

// Función para generar IDs estáticos (useful for getStaticPaths)
export function generatePokemonIds(limit = API_CONFIG.defaultLimit): string[] {
  return Array.from({ length: limit }, (_, i) => (i + 1).toString());
}