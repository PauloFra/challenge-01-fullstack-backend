import { Inject, Injectable } from '@nestjs/common';
import { Knex } from 'knex';
import { KNEX_CONNECTION } from '../../../database/knex.provider';
import { User } from '../domain/user.entity';
import { IUserRepository } from '../domain/user.repository.interface';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(@Inject(KNEX_CONNECTION) private readonly knex: Knex) {}

  async findAll(): Promise<User[]> {
    return this.knex<User>('users')
      .where('is_deleted', false)
      .orderBy('created', 'desc');
  }

  async findById(id: number): Promise<User | null> {
    const user = await this.knex<User>('users')
      .where({ id, is_deleted: false })
      .first();

    return user || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.knex<User>('users')
      .where({ email, is_deleted: false })
      .first();

    return user || null;
  }

  async create(user: User): Promise<User> {
    const [createdUser] = await this.knex<User>('users')
      .insert(user)
      .returning('*');

    return createdUser;
  }

  async update(id: number, user: Partial<User>): Promise<User | null> {
    const [updatedUser] = await this.knex<User>('users')
      .where({ id, is_deleted: false })
      .update(user)
      .returning('*');

    return updatedUser || null;
  }

  async softDelete(id: number): Promise<boolean> {
    const result = await this.knex<User>('users')
      .where({ id })
      .update({
        is_deleted: true,
        deleted: new Date(),
      });

    return result > 0;
  }
}
