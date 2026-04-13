import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Filmes } from './filmes';
import { FilmesDto } from './filmes.dto/filmes.dto';

@Injectable()
export class FilmesService {
    constructor(
        @InjectModel(Filmes) private filmes: typeof Filmes,
    ) { }

    create(filmesDto: FilmesDto): Promise<Filmes | undefined> {
        return this.filmes.create({
            filme: filmesDto.filme,
            estiloId: filmesDto.estiloId,
            nome: filmesDto.nome,
            ano: filmesDto.ano,
            duracao: filmesDto.duracao,
            foto: filmesDto.foto,
            sinopse: filmesDto.sinopse,
            video: filmesDto.video
        } as Filmes);
    }

    readById(filme: number) {
        return this.filmes.findOne({
            where:
            {
                filme
            },
        });
    }

    read(nome: string) {
        return this.filmes.findOne({
            where: 
            { 
                nome
            },
        });
    }

    update(filmesDto: FilmesDto) {
        return this.filmes.update({
            estiloId: filmesDto.estiloId,
            nome: filmesDto.nome,
            ano: filmesDto.ano,
            duracao: filmesDto.duracao,
            foto: filmesDto.foto,
            sinopse: filmesDto.sinopse,
            video: filmesDto.video
        }, {
            where: 
            {
                filme: filmesDto.filme 
            },
        });
    }

    delete(filme: number) {
        return this.filmes.destroy({
            where:
            { 
                filme
            },
        });
    }
}