export class PokemonResponseDto {
  constructor(partial: Partial<PokemonResponseDto>) {
    Object.assign(this, partial);
  }

  id!: number;
  name!: string;
  species!: string;
  types!: string[];
  description!: string;
  thumbnail?: string;
}
