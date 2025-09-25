import { NotFoundException } from '@nestjs/common';
import { PokemonService } from './pokemon.service';

describe('PokemonService', () => {
  let service: PokemonService;

  beforeEach(() => {
    service = new PokemonService();
  });

  it('returns data for a known Pokémon', () => {
    const result = service.findById(1);

    expect(result).toMatchObject({
      id: 1,
      name: 'Bulbasaur',
      species: 'Seed Pokémon',
      types: ['Grass', 'Poison'],
    });
    expect(result.description.length).toBeGreaterThan(0);
    expect(result.thumbnail).toMatch(/^https?:\/\//);
  });

  it('throws when the Pokémon is not found', () => {
    expect(() => service.findById(9999)).toThrow(NotFoundException);
  });
});
