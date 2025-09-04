# Top API Gateway

API Gateway para o projeto que gerencia a comunicação entre o frontend e os microserviços.

## Arquitetura

Este serviço segue os princípios de Domain-Driven Design (DDD) e SOLID, servindo como ponto de entrada para todas as requisições do frontend.

## Requisitos

- Node.js 18+
- Docker e Docker Compose

## Estrutura do Projeto

```
src/
├── modules/         # Módulos por domínio (users, finance)
│   ├── users/       # Módulo de usuários
│   └── finance/     # Módulo de finanças
└── main.ts          # Ponto de entrada da aplicação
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
PORT=3000
USERS_SERVICE_HOST=top-users
USERS_SERVICE_PORT=3001
FINANCE_SERVICE_HOST=top-finance
FINANCE_SERVICE_PORT=3002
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
docker build -t top-api-gateway .

# Executar o container
docker run -p 3000:3000 top-api-gateway
```
