import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PokemonResponseDto } from './dto/pokemon-response.dto';
import { PokemonService } from './pokemon.service';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get(':id')
  getPokemonById(@Param('id', ParseIntPipe) id: number): PokemonResponseDto {
    return this.pokemonService.findById(id);
  }
}
