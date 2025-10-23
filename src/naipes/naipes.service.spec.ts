import { Test, TestingModule } from '@nestjs/testing';
import { NaipesService } from './naipes.service';

describe('NaipesService', () => {
  let service: NaipesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NaipesService],
    }).compile();

    service = module.get<NaipesService>(NaipesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
