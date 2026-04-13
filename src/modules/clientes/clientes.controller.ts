import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesDto } from './clientes.dto/clientes.dto';

@Controller('clientes')
export class ClientesController {
  constructor(
    private clientesService: ClientesService,
  ) {}

  @Post('create_cliente')
  create(@Body() clientesDto: ClientesDto) {
    return this.clientesService.create(clientesDto);
  }

  @Get('read_by_id')
  readById(@Query('cliente') cliente: number) {
    return this.clientesService.readById(cliente);
  }

  @Get('read')
  read(@Query('nome') nome: string) {
    return this.clientesService.read(nome);
  }

  @Put('update_cliente')
  update(@Body() clientesDto: ClientesDto) {
    return this.clientesService.update(clientesDto);
  }

  @Delete('delete_cliente')
  delete(@Query('cliente') cliente: number) {
    return this.clientesService.delete(cliente);
  }
}