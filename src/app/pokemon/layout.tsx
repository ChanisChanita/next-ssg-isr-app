import { ReactNode } from "react";
import { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";

export const metadata: Metadata = {
  title: "Pokédex - Next.js",
  description: "Explora el mundo Pokémon",
};

interface PokemonLayoutProps {
  children: ReactNode;
}

export default function PokemonLayout({ children }: PokemonLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900">
      <Navigation theme="pokemon" />
      {children}
    </div>
  );
}
