// Constantes de la aplicación
export const APP_CONFIG = {
  name: 'Pokédex Next.js',
  description: 'Explora el mundo Pokémon con Next.js 14',
  version: '1.0.0',
} as const;

// URLs de la API
export const API_ENDPOINTS = {
  pokemonList: 'https://pokeapi.co/api/v2/pokemon',
  pokemon: (nameOrId: string | number) => `https://pokeapi.co/api/v2/pokemon/${nameOrId}`,
  pokemonSpecies: (id: number) => `https://pokeapi.co/api/v2/pokemon-species/${id}`,
} as const;

// Configuración de la API
export const API_CONFIG = {
  defaultLimit: 151, // Primeros 151 Pokémon (Kanto)
  revalidateInterval: 86400, // 24 horas en segundos
  requestTimeout: 10000, // 10 segundos
} as const;

// URLs de imágenes
export const IMAGE_URLS = {
  dreamWorld: (id: number) => 
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`,
  officialArtwork: (id: number) => 
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
  sprite: (id: number) => 
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
} as const;

// Colores por tipo de Pokémon
export const TYPE_COLORS = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
} as const;

// Configuración de la UI
export const UI_CONFIG = {
  animation: {
    duration: 200,
    easing: 'ease-in-out',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
} as const;