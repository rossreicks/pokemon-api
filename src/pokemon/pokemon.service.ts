import { Injectable, NotFoundException } from '@nestjs/common';
import { PokemonResponseDto } from './dto/pokemon-response.dto';
import Pokedex from '../../bin/pokedex.json';

interface PokemonRecord {
  id: number;
  name: {
    english: string;
  };
  type: string[];
  species: string;
  description: string;
  image?: {
    thumbnail?: string;
  };
}

@Injectable()
export class PokemonService {
  private readonly pokemonById = new Map<number, PokemonRecord>();

  constructor() {
    const entries: PokemonRecord[] = Pokedex;

    for (const entry of entries) {
      this.pokemonById.set(entry.id, entry);
    }
  }

  findById(id: number): PokemonResponseDto {
    const pokemon = this.pokemonById.get(id);

    if (!pokemon) {
      throw new NotFoundException(`Pokémon with id ${id} not found.`);
    }

    return new PokemonResponseDto({
      id: pokemon.id,
      name: pokemon.name.english,
      species: pokemon.species,
      types: [...pokemon.type],
      description: pokemon.description,
      thumbnail: pokemon.image?.thumbnail,
    });
  }
}
