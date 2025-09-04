# Top Users Microservice

## O que é este serviço?

Este é o microserviço responsável por gerenciar usuários do sistema. Foi desenvolvido com NestJS e TypeScript, seguindo boas práticas de organização de código. Ele permite fazer todas as operações básicas com usuários (criar, ler, atualizar, deletar) e se comunica com outros serviços através de TCP.

### O que ele faz?

- Permite criar, listar, atualizar e remover usuários
- Valida os dados antes de salvar
- Não apaga dados de verdade, só marca como excluído
- Guarda quem criou/alterou quando
- Conversa com o API Gateway usando TCP

### Campos do usuário

- **nome** (texto): Nome completo da pessoa
- **email** (texto): Email único (não pode repetir)
- **rua** (texto): Rua do endereço
- **numero** (texto): Número da casa
- **bairro** (texto): Bairro
- **complemento** (texto): Complemento do endereço
- **cidade** (texto): Cidade
- **estado** (texto): Estado
- **cep** (texto): CEP
- **status** (ativo/inativo): Se o usuário está ativo ou não
- **is_deleted** (sim/não): Se foi excluído
- **created** (data): Quando foi criado
- **updated** (data): Quando foi alterado pela última vez
- **deleted** (data): Quando foi excluído

## Tecnologias que usamos

- **NestJS**: Framework que ajuda a organizar o código
- **TypeScript**: Linguagem que evita muitos erros
- **Knex.js**: Ferramenta para trabalhar com banco de dados
- **PostgreSQL**: Banco de dados onde ficam salvos os dados
- **TCP**: Como este serviço conversa com os outros
- **Jest**: Ferramenta para fazer testes

## Instalação e Execução

### O que você precisa

- Node.js (versão 18 ou mais recente)
- npm ou yarn
- PostgreSQL (banco de dados)
- Docker (se quiser usar containers)

### Instalação Local

1. Clone o repositório:

```bash
git clone <url-do-repositorio-top-users>
cd top-users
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
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=users_db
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
docker build -t top-users .

# Execução do container
docker run -p 3001:3001 top-users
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
knex seed:run --specific=01_initial_users.js
```

### Criar Nova Migração

```bash
knex migrate:make create_users_table
```

### Criar Novo Seed

```bash
knex seed:make 02_additional_users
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
│   └── user/             # Módulo de usuários
│       ├── user.controller.ts
│       ├── user.service.ts
│       ├── user.entity.ts
│       └── user.repository.ts
├── migrations/           # Arquivos de migração
└── seeds/               # Arquivos de seed
```

## Operações TCP Disponíveis

### Usuários

- `findAll` - Listar todos os usuários
- `findById` - Buscar usuário por ID
- `create` - Criar novo usuário
- `update` - Atualizar usuário
- `delete` - Deletar usuário (soft delete)
- `findByEmail` - Buscar usuário por email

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
    client: "postgresql",
    connection: {
      host: process.env.DB_HOST || "localhost",
      port: process.env.DB_PORT || 5432,
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_NAME || "users_db",
    },
    migrations: {
      directory: "./migrations",
    },
    seeds: {
      directory: "./seeds",
    },
  },
  // ... outras configurações
};
```

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.
