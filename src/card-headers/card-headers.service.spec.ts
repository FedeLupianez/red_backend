import { Test, TestingModule } from '@nestjs/testing';
import { CardHeadersService } from './card-headers.service';

describe('CardHeadersService', () => {
  let service: CardHeadersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CardHeadersService],
    }).compile();

    service = module.get<CardHeadersService>(CardHeadersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
