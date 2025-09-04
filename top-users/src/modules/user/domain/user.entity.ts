export enum UserStatus {
  ACTIVE = "ativo",
  INACTIVE = "inativo",
}

export class User {
  id?: number;
  nome: string = "";
  email: string = "";
  rua: string = "";
  numero: string | number = "";
  bairro: string = "";
  complemento?: string;
  cidade: string = "";
  estado: string = "";
  cep: string = "";
  status: UserStatus = UserStatus.ACTIVE;
  is_deleted: boolean = false;
  created?: Date;
  updated?: Date;
  deleted?: Date | null;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
