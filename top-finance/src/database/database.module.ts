import { Module } from '@nestjs/common';
import { knexProvider } from './knex.provider';

@Module({
  providers: [knexProvider],
  exports: [knexProvider],
})
export class DatabaseModule {}
