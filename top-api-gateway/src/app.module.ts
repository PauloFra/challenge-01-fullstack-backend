import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { FinanceModule } from './modules/finance/finance.module';

@Module({
  imports: [
    UsersModule,
    FinanceModule,
  ],
})
export class AppModule {}
