import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Finance } from '../domain/finance.entity';
import { IFinanceRepository } from '../domain/finance.repository.interface';

@Injectable()
export class FinanceService {
  constructor(@Inject('IFinanceRepository') private readonly financeRepository: IFinanceRepository) {}

  async findAll(userId?: number): Promise<Finance[]> {
    return this.financeRepository.findAll(userId);
  }

  async findById(id: number): Promise<Finance> {
    const finance = await this.financeRepository.findById(id);
    if (!finance) {
      throw new NotFoundException(`Finance record with ID ${id} not found`);
    }
    return finance;
  }

  async create(finance: Finance): Promise<Finance> {
    const newFinance = {
      ...finance,
      is_deleted: false,
      created: new Date(),
    };

    return this.financeRepository.create(newFinance);
  }

  async update(id: number, finance: Partial<Finance>): Promise<Finance> {
    const updatedFinance = await this.financeRepository.update(id, {
      ...finance,
      updated: new Date(),
    });

    if (!updatedFinance) {
      throw new NotFoundException(`Finance record with ID ${id} not found`);
    }

    return updatedFinance;
  }

  async delete(id: number): Promise<boolean> {
    const finance = await this.financeRepository.findById(id);
    if (!finance) {
      throw new NotFoundException(`Finance record with ID ${id} not found`);
    }

    return this.financeRepository.softDelete(id);
  }
}
