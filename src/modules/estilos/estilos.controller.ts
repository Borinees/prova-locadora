import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { EstilosService } from './estilos.service';
import { EstilosDto } from './estilos.dto/estilos.dto';

@Controller('estilos')
export class EstilosController {

    constructor(
        private estilosService : EstilosService,
    ){}

    @Post('create_estilo')
    create(@Body() estilosDto : EstilosDto)
    {
        return this.estilosService.create(estilosDto)
    }

    @Get('read_by_id')
    readById(@Query('estilo') estilo: number)
    {
        return this.estilosService.readById(estilo);
    }

    @Get('read')
    read(@Query('nome') nome: string)
    {
        return this.estilosService.read(nome);
    }

    @Put('update_estilo')
    update(@Body() estilosDto : EstilosDto)
    {
        return this.estilosService.update(estilosDto);
    }

    @Delete('delete_estilo')
    delete(@Query('estilo') estilo: number)
    {
        return this.estilosService.delete(estilo);
    }
}
