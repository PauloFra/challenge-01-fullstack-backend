# Top API Gateway

## O que é este projeto?

Este é o API Gateway do sistema, feito com NestJS e TypeScript. Ele funciona como uma porta de entrada principal para todos os outros serviços da aplicação. Basicamente, ele recebe as requisições do frontend e decide para qual serviço enviar (usuários ou finanças), organizando tudo de forma limpa.

### O que ele faz?

- Direciona as requisições para os serviços certos
- Conversa com os outros serviços usando TCP
- Cuida da autenticação e permissões
- Junta informações de diferentes serviços quando preciso
- Controla o fluxo de requisições para não sobrecarregar

## Tecnologias que usamos

- **NestJS**: Framework que ajuda a construir aplicações mais organizadas
- **TypeScript**: Linguagem que ajuda a evitar erros no código
- **TCP**: Como os serviços conversam entre si
- **Jest**: Ferramenta para fazer testes

## Instalação e Execução

### O que você precisa

- Node.js (versão 18 ou mais recente)
- npm ou yarn
- Docker (se quiser usar containers)

### Instalação Local

1. Clone o repositório:

```bash
git clone <url-do-repositorio-api-gateway>
cd top-api-gateway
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
PORT=3000
USERS_SERVICE_HOST=localhost
USERS_SERVICE_PORT=3001
FINANCE_SERVICE_HOST=localhost
FINANCE_SERVICE_PORT=3002
```

4. Execute o serviço:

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
docker build -t top-api-gateway .

# Execução do container
docker run -p 3000:3000 top-api-gateway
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

Este serviço não tem banco de dados próprio, pois ele só faz o papel de intermediário. As migrações e os dados iniciais são gerenciados pelos outros serviços (de usuários e finanças).

## Como o código está organizado

```
src/
├── app.module.ts          # Arquivo principal da aplicação
├── main.ts               # Onde tudo começa a rodar
├── domain/               # Regras de negócio e entidades
└── modules/              # Os módulos da aplicação
    ├── users/            # Tudo relacionado a usuários
    └── finance/          # Tudo relacionado a finanças
```

## Endpoints disponíveis

### Para usuários

- `GET /users` - Lista todos os usuários
- `GET /users/:id` - Busca um usuário específico
- `POST /users` - Cria um novo usuário
- `PUT /users/:id` - Atualiza um usuário
- `DELETE /users/:id` - Remove um usuário

### Para finanças

- `GET /finances` - Lista todas as transações
- `GET /finances/:id` - Busca uma transação específica
- `POST /finances` - Cria uma nova transação
- `PUT /finances/:id` - Atualiza uma transação
- `DELETE /finances/:id` - Remove uma transação

## Comandos disponíveis

- `npm run build` - Prepara o código para produção
- `npm run start` - Inicia em modo produção
- `npm run start:dev` - Inicia em modo desenvolvimento (mais fácil para testar)
- `npm run start:debug` - Inicia para depurar código
- `npm run start:prod` - Inicia em modo produção
- `npm run lint` - Verifica se o código está bem escrito
- `npm run lint:fix` - Corrige automaticamente problemas de estilo
- `npm run test` - Roda os testes básicos
- `npm run test:watch` - Roda testes e fica observando mudanças
- `npm run test:cov` - Roda testes e mostra cobertura
- `npm run test:debug` - Roda testes para depurar
- `npm run test:e2e` - Roda testes completos da aplicação

## Como contribuir

1. Faça um fork do projeto
2. Crie uma nova branch para sua melhoria (`git checkout -b minha-melhoria`)
3. Salve suas mudanças (`git commit -m 'Adicionei uma nova funcionalidade'`)
4. Envie para o seu fork (`git push origin minha-melhoria`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.
