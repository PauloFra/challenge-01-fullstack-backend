import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateFinanceDto {
  @IsNotEmpty()
  @IsNumber()
  user_id: number = 0;

  @IsNotEmpty()
  @IsNumber()
  valor: number = 0;

  @IsNotEmpty()
  @IsString()
  descricao: string = '';
}
