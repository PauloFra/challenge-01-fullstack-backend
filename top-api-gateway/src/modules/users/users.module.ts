import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { UsersController } from './users.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USERS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.USERS_SERVICE_HOST || 'top-users',
          port: parseInt(process.env.USERS_SERVICE_PORT || '3001'),
        },
      },
    ]),
  ],
  controllers: [UsersController],
})
export class UsersModule {}
