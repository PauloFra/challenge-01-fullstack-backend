import { Finance } from './finance.entity';

export interface IFinanceRepository {
  findAll(userId?: number): Promise<Finance[]>;
  findById(id: number): Promise<Finance | null>;
  create(finance: Finance): Promise<Finance>;
  update(id: number, finance: Partial<Finance>): Promise<Finance | null>;
  softDelete(id: number): Promise<boolean>;
}
