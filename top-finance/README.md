# Top Finance Microservice

Microserviço para gerenciamento financeiro do projeto  .

## Arquitetura

Este serviço segue os princípios de Domain-Driven Design (DDD) e SOLID, utilizando:

- NestJS como framework
- Knex.js para acesso ao banco de dados
- PostgreSQL como banco de dados

## Requisitos

- Node.js 18+
- PostgreSQL
- Docker (opcional)

## Estrutura do Projeto

```
src/
├── modules/
│   └── finance/
│       ├── application/     # Casos de uso e DTOs
│       ├── domain/          # Entidades e interfaces do domínio
│       ├── infrastructure/  # Implementações de repositórios
│       └── interface/       # Controladores
├── database/               # Configuração do Knex
└── main.ts                 # Ponto de entrada da aplicação
migrations/                 # Migrações do Knex
seeds/                      # Seeds para popular o banco
```

## Instalação

```bash
# Instalar dependências
npm install
```

## Configuração

Crie um arquivo .env na raiz do projeto com as seguintes variáveis:

```
NODE_ENV=development
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=top_finance
```

## Banco de Dados

```bash
# Executar migrações
npm run migrate

# Reverter migrações
npm run migrate:rollback

# Executar seeds
npm run seed
```

## Execução

```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod
```

## Testes

```bash
# Testes unitários
npm test

# Testes e2e
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## Docker

```bash
# Construir a imagem
docker build -t top-finance .

# Executar o container
docker run -p 3002:3002 top-finance
```
