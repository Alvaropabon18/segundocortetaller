import { Controller, Get, Param } from '@nestjs/common'; 
import { NaipesService } from './naipes.service';
import { Tipo } from './naipes.model';

@Controller('naipes')
export class NaipesController {
    constructor(private service: NaipesService) {} 
    @Get() 
    getNaipes(){
        return this.service.getNaipes();
    } 

    @Get(":tipo") 
    getCartasporTipo(@Param("tipo") tipo) {
        return this.service.getcartasByTipo(tipo);
    }
}
