import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator";
import { UserStatus } from "../../domain/user.entity";

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  nome: string = "";

  @IsNotEmpty()
  @IsEmail()
  email: string = "";

  @IsNotEmpty()
  @IsString()
  rua: string = "";

  @IsNotEmpty()
  numero: string | number = "";

  @IsNotEmpty()
  @IsString()
  bairro: string = "";

  @IsOptional()
  @IsString()
  complemento?: string;

  @IsNotEmpty()
  @IsString()
  cidade: string = "";

  @IsNotEmpty()
  @IsString()
  estado: string = "";

  @IsNotEmpty()
  @IsString()
  cep: string = "";

  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}
