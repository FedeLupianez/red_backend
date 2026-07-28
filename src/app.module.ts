import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from 'data-source';
import { CompaniesModule } from './entities/companies/companies.module';
import { FoldersModule } from './entities/folders/folders.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './entities/users/users.module';
import { AdminsModule } from './entities/admins/admins.module';
import { DatabaseService } from './database/database.service';
import { BillsModule } from './entities/bills/bills.module';
import { PlansModule } from './entities/plans/plans.module';
import { PaymentsModule } from './entities/payments/payments.module';
import { CardHeadersModule } from './card-headers/card-headers.module';
import { CardsDataModule } from './cards-data/cards-data.module';
import { CardCategoriesModule } from './card-categories/card-categories.module';
import { TemplatesModule } from './templates/templates.module';
import { CompaniesCategoriesModule } from './companies_categories/companies_categories.module';

@Module({
    imports: [
        TypeOrmModule.forRoot(dataSourceOptions),
        CompaniesModule,
        FoldersModule,
        UserModule,
        AuthModule,
        UsersModule,
        AdminsModule,
        BillsModule,
        PlansModule,
        PaymentsModule,
        CardHeadersModule,
        CardsDataModule,
        CardCategoriesModule,
        TemplatesModule,
        CompaniesCategoriesModule
    ],
    controllers: [AppController],
    providers: [AppService, DatabaseService],
})
export class AppModule { }
