import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Estilos } from './estilos';
import { EstilosDto } from './estilos.dto/estilos.dto';

@Injectable()
export class EstilosService {

    constructor(
        @InjectModel(Estilos) private estilos : typeof Estilos,
    ){}

    create(estilosDto : EstilosDto) : Promise<Estilos | undefined> {
        
        return this.estilos.create({
            estilo: estilosDto.estilo,
            nome: estilosDto.nome
        } as Estilos);
    }

    readById(estilo: number) {

        return this.estilos.findOne({
            where:
            {
                estilo
            }
        });
    }

    read(nome: string) {

        return this.estilos.findOne({
            where:
            {
                nome
            }
        });
    }

    update(estilosDto : EstilosDto) {

        return this.estilos.update({
            nome: estilosDto.nome
        }, {
            where:
            {
                estilo: estilosDto.estilo
            }
        });
    }

    delete(estilo:number) {
        
        return this.estilos.destroy({
            where:
            {
                estilo
            }
        })
    }
    
}
