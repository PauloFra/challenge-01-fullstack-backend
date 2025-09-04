import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { FinanceController } from './finance.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'FINANCE_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.FINANCE_SERVICE_HOST || 'top-finance',
          port: parseInt(process.env.FINANCE_SERVICE_PORT || '3002'),
        },
      },
    ]),
  ],
  controllers: [FinanceController],
})
export class FinanceModule {}
