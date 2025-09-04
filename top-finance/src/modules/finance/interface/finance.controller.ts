import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { FinanceService } from '../application/finance.service';
import { CreateFinanceDto } from '../application/dto/create-finance.dto';
import { UpdateFinanceDto } from '../application/dto/update-finance.dto';

@Controller()
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @MessagePattern({ cmd: 'findAllFinances' })
  async findAll(data: { userId?: number }) {
    return this.financeService.findAll(data.userId);
  }

  @MessagePattern({ cmd: 'findOneFinance' })
  async findOne(data: { id: number }) {
    return this.financeService.findById(data.id);
  }

  @MessagePattern({ cmd: 'createFinance' })
  async create(createFinanceDto: CreateFinanceDto) {
    return this.financeService.create({
      ...createFinanceDto,
      is_deleted: false,
    });
  }

  @MessagePattern({ cmd: 'updateFinance' })
  async update(data: { id: number } & UpdateFinanceDto) {
    const { id, ...updateFinanceDto } = data;
    return this.financeService.update(id, updateFinanceDto);
  }

  @MessagePattern({ cmd: 'deleteFinance' })
  async remove(data: { id: number }) {
    return this.financeService.delete(data.id);
  }
}
