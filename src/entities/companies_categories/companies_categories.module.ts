import { Module } from '@nestjs/common';
import { CompaniesCategoriesService } from './companies_categories.service';

@Module({
  providers: [CompaniesCategoriesService]
})
export class CompaniesCategoriesModule {}
