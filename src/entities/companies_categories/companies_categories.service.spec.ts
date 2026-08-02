import { Test, TestingModule } from '@nestjs/testing';
import { CompaniesCategoriesService } from './companies_categories.service';

describe('CompaniesCategoriesService', () => {
  let service: CompaniesCategoriesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompaniesCategoriesService],
    }).compile();

    service = module.get<CompaniesCategoriesService>(CompaniesCategoriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
