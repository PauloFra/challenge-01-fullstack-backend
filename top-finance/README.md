# Top Finance Microservice

## O que é este serviço?

Este é o microserviço que cuida de tudo relacionado a finanças do sistema. Foi feito com NestJS e TypeScript, seguindo boas práticas de organização. Ele permite criar, listar, atualizar e remover transações financeiras, se comunicando com outros serviços via TCP.

### O que ele faz?
- Criar, listar, atualizar e remover transações financeiras
- Validar dados antes de salvar
- Não apagar dados de verdade, só marcar como excluído
- Guardar quem criou/alterou quando
- Relacionar transações com usuários
- Conversar com o API Gateway usando TCP

### Entidade Finance
- **user_id** (foreign key): ID do usuário relacionado
- **valor** (decimal): Valor da transação financeira
- **descricao** (string): Descrição da transação
- **is_deleted** (boolean): Flag de exclusão lógica
- **created** (timestamp): Data de criação
- **updated** (timestamp): Data da última atualização
- **deleted** (timestamp): Data de exclusão

## Tecnologias Utilizadas

- **NestJS**: Framework para construção de aplicações escaláveis
- **TypeScript**: Linguagem de programação tipada
- **Knex.js**: Query builder e migrações
- **PostgreSQL**: Banco de dados
- **TCP**: Protocolo de comunicação
- **Jest**: Framework de testes

## Instalação e Execução

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn
- PostgreSQL
- Docker (opcional)

### Instalação Local

1. Clone o repositório:
```bash
git clone <url-do-repositorio-top-finance>
cd top-finance
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com as configurações:
```env
NODE_ENV=development
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=finance_db
```

4. Configure o banco de dados:
```bash
# Instalar dependências do Knex globalmente (opcional)
npm install -g knex

# Executar migrações
npm run migrate

# Executar seeds
npm run seed
```

5. Execute o serviço:
```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod
```

### Execução com Docker

```bash
# Build da imagem
docker build -t top-finance .

# Execução do container
docker run -p 3002:3002 top-finance
```

## Testes

### Executar Todos os Testes
```bash
npm run test
```

### Executar Testes E2E
```bash
npm run test:e2e
```

### Executar Testes com Cobertura
```bash
npm run test:cov
```

### Executar Testes em Modo Watch
```bash
npm run test:watch
```

## Migração e Seed de Dados

### Executar Migrações
```bash
# Executar todas as migrações
npm run migrate

# Executar migração específica
knex migrate:up

# Reverter última migração
knex migrate:down

# Verificar status das migrações
knex migrate:status
```

### Executar Seeds
```bash
# Executar todos os seeds
npm run seed

# Executar seed específico
knex seed:run

# Executar seed específico
knex seed:run --specific=01_initial_finances.js
```

### Criar Nova Migração
```bash
knex migrate:make create_finances_table
```

### Criar Novo Seed
```bash
knex seed:make 02_additional_finances
```

## Estrutura do Projeto

```
src/
├── app.module.ts          # Módulo principal da aplicação
├── main.ts               # Ponto de entrada da aplicação
├── database/             # Configuração do banco de dados
│   ├── database.module.ts
│   └── knex.provider.ts
├── modules/              # Módulos da aplicação
│   └── finance/          # Módulo de finanças
│       ├── finance.controller.ts
│       ├── finance.service.ts
│       ├── finance.entity.ts
│       └── finance.repository.ts
├── migrations/           # Arquivos de migração
└── seeds/               # Arquivos de seed
```

## Operações TCP Disponíveis

### Finanças
- `findAll` - Listar todas as finanças
- `findById` - Buscar finança por ID
- `create` - Criar nova finança
- `update` - Atualizar finança
- `delete` - Deletar finança (soft delete)
- `findByUserId` - Buscar finanças por usuário
- `getTotalByUser` - Calcular total de finanças por usuário

## Scripts Disponíveis

- `npm run build` - Compilar o projeto
- `npm run start` - Iniciar em modo produção
- `npm run start:dev` - Iniciar em modo desenvolvimento
- `npm run start:debug` - Iniciar em modo debug
- `npm run start:prod` - Iniciar em modo produção
- `npm run lint` - Executar linter
- `npm run lint:fix` - Corrigir problemas do linter
- `npm run test` - Executar testes unitários
- `npm run test:watch` - Executar testes em modo watch
- `npm run test:cov` - Executar testes com cobertura
- `npm run test:debug` - Executar testes em modo debug
- `npm run test:e2e` - Executar testes E2E
- `npm run migrate` - Executar migrações
- `npm run seed` - Executar seeds

## Configuração do Banco de Dados

### Knexfile.js
```javascript
module.exports = {
  development: {
    client: 'postgresql',
    connection: {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'finance_db',
    },
    migrations: {
      directory: './migrations',
    },
    seeds: {
      directory: './seeds',
    },
  },
  // ... outras configurações
};
```

## Relacionamentos

### Com Usuários
O microserviço de finanças mantém relacionamento com usuários através do campo `user_id`. Este relacionamento é gerenciado através de chave estrangeira no banco de dados.

### Operações Relacionadas
- Buscar finanças por usuário específico
- Calcular totais de finanças por usuário
- Validação de existência do usuário antes de criar/atualizar finanças

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.
