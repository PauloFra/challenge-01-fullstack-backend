import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateFinanceDto {
  @IsOptional()
  @IsNumber()
  user_id?: number;

  @IsOptional()
  @IsNumber()
  valor?: number;

  @IsOptional()
  @IsString()
  descricao?: string;
}
