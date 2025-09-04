import { Module } from '@nestjs/common';
import { FinanceController } from './interface/finance.controller';
import { FinanceService } from './application/finance.service';
import { FinanceRepository } from './infrastructure/finance.repository';
import { DatabaseModule } from '../../database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [FinanceController],
  providers: [
    FinanceService,
    {
      provide: 'IFinanceRepository',
      useClass: FinanceRepository,
    },
  ],
})
export class FinanceModule {}
