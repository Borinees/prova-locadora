import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { filmesService } from './filmes.service';
import { FilmesDto } from './filmes.dto/filmes.dto';

@Controller('filmes')
export class FilmesController {
  constructor(
    private filmesService: filmesService,
  ) {}

  @Post('create_filme')
  create(@Body() filmesDto: FilmesDto) {
    return this.filmesService.create(filmesDto);
  }

  @Get('read_by_id')
  readById(@Query('filme') filme: number) {
    return this.filmesService.readById(filme);
  }

  @Get('read')
  read(@Query('nome') nome: string) {
    return this.filmesService.read(nome);
  }

  @Put('update_filme')
  update(@Body() filmesDto: FilmesDto) {
    return this.filmesService.update(filmesDto);
  }

  @Delete('delete_filme')
  delete(@Query('filme') filme: number) {
    return this.filmesService.delete(filme);
  }
}
