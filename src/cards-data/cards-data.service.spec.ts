import { Test, TestingModule } from '@nestjs/testing';
import { CardsDataService } from './cards-data.service';

describe('CardsDataService', () => {
  let service: CardsDataService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CardsDataService],
    }).compile();

    service = module.get<CardsDataService>(CardsDataService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
