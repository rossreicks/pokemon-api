import { NotFoundException } from '@nestjs/common';
import { PokemonService } from 'src/pokemon/pokemon.service';

describe('PokemonService', () => {
  let service: PokemonService;

  beforeEach(() => {
    service = new PokemonService();
  });

  it('returns the mapped data for a known Pokémon id', () => {
    const result = service.findById(1);

    expect(result).toMatchObject({
      id: 1,
      name: 'Bulbasaur',
      species: 'Seed Pokémon',
      types: ['Grass', 'Poison'],
      description: expect.stringMatching(/Bulbasaur/i),
    });
    expect(result.thumbnail).toBe(
      'https://raw.githubusercontent.com/Purukitto/pokemon-data.json/master/images/pokedex/thumbnails/001.png',
    );
  });

  it('throws a NotFoundException when the id does not exist', () => {
    expect(() => service.findById(9999)).toThrow(NotFoundException);
  });
});
