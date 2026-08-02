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
import { CardCategoriesModule } from './entities/card-categories/card-categories.module';
import { TemplatesModule } from './entities/templates/templates.module';
import { CompaniesCategoriesModule } from './entities/companies_categories/companies_categories.module';
import { CardsModule } from './entities/cards/cards.module';
import { CardsController } from './entities/cards/cards.controller';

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
        CardCategoriesModule,
        TemplatesModule,
        CompaniesCategoriesModule,
        CardsModule
    ],
    controllers: [AppController, CardsController],
    providers: [AppService, DatabaseService],
})
export class AppModule { }
