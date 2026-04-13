import { Injectable } from '@nestjs/common';
import { Clientes } from './clientes';
import { InjectModel } from '@nestjs/sequelize';
import { ClientesDto } from './clientes.dto/clientes.dto';

@Injectable()
export class ClientesService {
    constructor(
        @InjectModel(Clientes) private clientes: typeof Clientes,
    ) { }

    create(clientesDto: ClientesDto): Promise<Clientes | undefined> {
        return this.clientes.create({
            cliente: clientesDto.cliente,
            nome: clientesDto.nome,
            endereco: clientesDto.endereco,
            fone: clientesDto.fone,
        } as Clientes);
    }

    readById(cliente: number) {
        return this.clientes.findOne({
            where:
            {
                cliente
            },
        });
    }

    read(nome: string) {
        return this.clientes.findOne({
            where: 
            { 
                nome
            },
        });
    }

    update(clientesDto: ClientesDto) {
        return this.clientes.update({
            nome: clientesDto.nome,
            endereco: clientesDto.endereco,
            fone: clientesDto.fone,
        }, {
            where: 
            {
                cliente: clientesDto.cliente 
            },
        });
    }

    delete(cliente: number) {
        return this.clientes.destroy({
            where:
            { 
                cliente
            },
        });
    }
}