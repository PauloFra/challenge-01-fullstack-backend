import { Provider } from '@nestjs/common';
import * as Knex from 'knex';
import * as dotenv from 'dotenv';

dotenv.config();

export const KNEX_CONNECTION = 'KNEX_CONNECTION';

export const knexProvider: Provider = {
  provide: KNEX_CONNECTION,
  useFactory: () => {
    const config = {
      client: 'pg',
      connection: {
        host: process.env.DB_HOST || 'top-finance-db',
        port: parseInt(process.env.DB_PORT || '5432'),
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        database: process.env.DB_NAME || 'top_finance',
      },
      migrations: {
        tableName: 'knex_migrations',
        directory: './migrations',
      },
      seeds: {
        directory: './seeds',
      },
    };

    return Knex.knex(config);
  },
};
