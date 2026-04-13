import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Locacoes } from './locacoes';
import { LocacoesDto } from './locacoes.dto/locacoes.dto';

@Injectable()
export class LocacoesService {

    constructor(
            @InjectModel(Locacoes) private locacoes : typeof Locacoes,
        ){}
    
        create(locacoesDto : LocacoesDto) : Promise<Locacoes | undefined> {
            
            return this.locacoes.create({
                locacao: locacoesDto.locacao,
                filme: locacoesDto.filme,
                cliente: locacoesDto.cliente,
                emissao: locacoesDto.emissao,
                devolucao: locacoesDto.devolucao,
                valor: locacoesDto.valor
            } as Locacoes);
        }
    
        readById(locacao: number) {
    
            return this.locacoes.findOne({
                where:
                {
                    locacao
                }
            });
        }
    
        read(cliente: number) {
    
            return this.locacoes.findOne({
                where:
                {
                    cliente
                }
            });
        }
    
        update(locacoesDto : LocacoesDto) {
    
            return this.locacoes.update({
                filme: locacoesDto.filme,
                cliente: locacoesDto.cliente,
                emissao: locacoesDto.emissao,
                devolucao: locacoesDto.devolucao,
                valor: locacoesDto.valor
            }, {
                where:
                {
                    locacao: locacoesDto.locacao
                }
            });
        }
    
        delete(locacao:number) {
            
            return this.locacoes.destroy({
                where:
                {
                    locacao
                }
            })
        }
}
