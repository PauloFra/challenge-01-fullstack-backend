import { Body, Controller, Delete, Get, Inject, Param, Post, Put, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('finance')
export class FinanceController {
  constructor(
    @Inject('FINANCE_SERVICE') private readonly financeClient: ClientProxy,
  ) {}

  @Get()
  findAll(@Query('userId') userId?: string): Observable<any> {
    return this.financeClient.send({ cmd: 'findAllFinances' }, { userId });
  }

  @Get(':id')
  findOne(@Param('id') id: string): Observable<any> {
    return this.financeClient.send({ cmd: 'findOneFinance' }, { id });
  }

  @Post()
  create(@Body() createFinanceDto: any): Observable<any> {
    return this.financeClient.send({ cmd: 'createFinance' }, createFinanceDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateFinanceDto: any): Observable<any> {
    return this.financeClient.send(
      { cmd: 'updateFinance' },
      { id, ...updateFinanceDto },
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string): Observable<any> {
    return this.financeClient.send({ cmd: 'deleteFinance' }, { id });
  }
}
