import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NaipesModule } from './naipes/naipes.module';
import { MundialModule } from './mundial/mundial.module';

@Module({
  imports: [NaipesModule, MundialModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
