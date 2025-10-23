import { Test, TestingModule } from '@nestjs/testing';
import { NaipesController } from './naipes.controller';

describe('NaipesController', () => {
  let controller: NaipesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NaipesController],
    }).compile();

    controller = module.get<NaipesController>(NaipesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
