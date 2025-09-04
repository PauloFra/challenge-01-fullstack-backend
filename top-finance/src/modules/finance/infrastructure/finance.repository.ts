import { Inject, Injectable } from '@nestjs/common';
import { Knex } from 'knex';
import { KNEX_CONNECTION } from '../../../database/knex.provider';
import { Finance } from '../domain/finance.entity';
import { IFinanceRepository } from '../domain/finance.repository.interface';

@Injectable()
export class FinanceRepository implements IFinanceRepository {
  constructor(@Inject(KNEX_CONNECTION) private readonly knex: Knex) {}

  async findAll(userId?: number): Promise<Finance[]> {
    const query = this.knex<Finance>('finances')
      .where('is_deleted', false)
      .orderBy('created', 'desc');

    if (userId) {
      query.where('user_id', userId);
    }

    return query;
  }

  async findById(id: number): Promise<Finance | null> {
    const finance = await this.knex<Finance>('finances')
      .where({ id, is_deleted: false })
      .first();

    return finance || null;
  }

  async create(finance: Finance): Promise<Finance> {
    const [createdFinance] = await this.knex<Finance>('finances')
      .insert(finance)
      .returning('*');

    return createdFinance;
  }

  async update(id: number, finance: Partial<Finance>): Promise<Finance | null> {
    const [updatedFinance] = await this.knex<Finance>('finances')
      .where({ id, is_deleted: false })
      .update(finance)
      .returning('*');

    return updatedFinance || null;
  }

  async softDelete(id: number): Promise<boolean> {
    const result = await this.knex<Finance>('finances')
      .where({ id })
      .update({
        is_deleted: true,
        deleted: new Date(),
      });

    return result > 0;
  }
}
