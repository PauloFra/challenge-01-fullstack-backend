export class Finance {
  id?: number;
  user_id: number;
  valor: number;
  descricao: string;
  is_deleted: boolean;
  created?: Date;
  updated?: Date | null;
  deleted?: Date | null;

  constructor(partial: Partial<Finance>) {
    this.user_id = partial.user_id || 0;
    this.valor = partial.valor || 0;
    this.descricao = partial.descricao || '';
    this.is_deleted = partial.is_deleted || false;
    this.id = partial.id;
    this.created = partial.created;
    this.updated = partial.updated;
    this.deleted = partial.deleted;
  }
}
