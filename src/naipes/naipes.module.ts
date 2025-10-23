import { Module } from '@nestjs/common';
import { NaipesService } from './naipes.service';
import { NaipesController } from './naipes.controller';

@Module({
  providers: [NaipesService],
  controllers: [NaipesController]
})
export class NaipesModule {}
