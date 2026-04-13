import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeConfigurationService } from './sequelize.configuration/sequelize.configuration.service';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

import { Estilos } from './modules/estilos/estilos';
import { EstilosService } from './modules/estilos/estilos.service';
import { EstilosController } from './modules/estilos/estilos.controller';

import { Locacoes } from './modules/locacoes/locacoes';
import { LocacoesService } from './modules/locacoes/locacoes.service';
import { LocacoesController } from './modules/locacoes/locacoes.controller';

import { Clientes } from './modules/clientes/clientes';
import { ClientesService } from './modules/clientes/clientes.service';
import { ClientesController } from './modules/clientes/clientes.controller';

import { Filmes } from './modules/filmes/filmes';
import { FilmesService } from './modules/filmes/filmes.service';
import { FilmesController } from './modules/filmes/filmes.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useClass: SequelizeConfigurationService,
    }),
    SequelizeModule.forFeature([Estilos, Locacoes, Clientes, Filmes]),
  ],
  controllers: [
    AppController,
    EstilosController,
    LocacoesController,
    ClientesController,
    FilmesController,
  ],
  providers: [
    AppService,
    SequelizeConfigurationService,
    EstilosService,
    LocacoesService,
    ClientesService,
    FilmesService,
  ],
})
export class AppModule {}