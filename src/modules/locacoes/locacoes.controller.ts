import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { LocacoesService } from './locacoes.service';
import { LocacoesDto } from './locacoes.dto/locacoes.dto';

@Controller('locacoes')
export class LocacoesController {
  constructor(
    private locacoesService: LocacoesService,
  ) {}

  @Post('create_locacao')
  create(@Body() locacoesDto: LocacoesDto) {
    return this.locacoesService.create(locacoesDto);
  }

  @Get('read_by_id')
  readById(@Query('locacao') locacao: number) {
    return this.locacoesService.readById(locacao);
  }

  @Get('read')
  read(@Query('cliente') cliente: number) {
    return this.locacoesService.read(cliente);
  }

  @Put('update_locacao')
  update(@Body() locacoesDto: LocacoesDto) {
    return this.locacoesService.update(locacoesDto);
  }

  @Delete('delete_locacao')
  delete(@Query('locacao') locacao: number) {
    return this.locacoesService.delete(locacao);
  }
}