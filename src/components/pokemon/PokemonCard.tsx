'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SimplePokemon } from '@/types/pokemon';
import { Card } from '@/components/ui/Card';
import { IMAGE_URLS } from '@/constants';
import { formatPokemonNumber } from '@/lib/utils';

interface PokemonCardProps {
  pokemon: SimplePokemon;
  priority?: boolean;
}

export function PokemonCard({ pokemon, priority = false }: PokemonCardProps) {
  const [imageSrc, setImageSrc] = useState(IMAGE_URLS.dreamWorld(pokemon.id));
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (!imageError) {
      // Primer fallback: oficial artwork
      setImageSrc(IMAGE_URLS.officialArtwork(pokemon.id));
      setImageError(true);
    } else {
      // Segundo fallback: sprite básico
      setImageSrc(IMAGE_URLS.sprite(pokemon.id));
    }
  };

  return (
    <Link href={`/pokemon/${pokemon.name}`}>
      <Card variant="interactive" className="text-gray-700 dark:text-gray-200">
        <div className="text-center">
          {/* Imagen del Pokémon */}
          <div className="relative w-32 h-32 mx-auto mb-4">
            <Image
              src={imageSrc}
              alt={pokemon.name}
              fill
              className="object-contain"
              priority={priority}
              sizes="(max-width: 768px) 128px, 128px"
              onError={handleImageError}
            />
          </div>

          {/* Información del Pokémon */}
          <h2 className="text-xl font-bold capitalize mb-2">
            {pokemon.name}
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            #{formatPokemonNumber(pokemon.id)}
          </p>
        </div>
      </Card>
    </Link>
  );
}