import { Module } from '@nestjs/common';
import { FinanceModule } from './modules/finance/finance.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    DatabaseModule,
    FinanceModule,
  ],
})
export class AppModule {}
