# API de Veículos e Marcas de Roupa

## Descrição

API REST desenvolvida com Node.js e Express como parte de um trabalho acadêmico, contemplando dois contextos de persistência de dados, autenticação com JWT, segurança baseada na OWASP Top 10, testes de integração e containerização com Docker.

---

## Tecnologias Utilizadas

### Runtime e Framework
- **Node.js v20** — plataforma de execução JavaScript no servidor, escolhida pela sua alta performance em aplicações I/O intensivas e pelo vasto ecossistema de pacotes disponíveis via npm.
- **Express.js** — framework minimalista para criação de APIs REST, utilizado para definição de rotas, middlewares e controllers de forma organizada e escalável.

### Bancos de Dados
- **MongoDB** (via Mongoose) — banco NoSQL orientado a documentos, utilizado para persistência dos recursos `carro`, `moto` e `marca de roupa`. A escolha se justifica pela flexibilidade do schema e pela facilidade de modelagem de dados semi-estruturados.
- **PostgreSQL** (via Sequelize) — banco relacional SQL, utilizado para persistência de `usuários`. A escolha se justifica pela necessidade de integridade referencial e suporte robusto a transações em dados sensíveis de autenticação.

### Autenticação e Segurança
- **JSON Web Token (JWT)** — mecanismo de autenticação stateless implementado com a biblioteca `jsonwebtoken`. Após o login, o servidor emite um token assinado que deve ser enviado no header `Authorization: Bearer <token>` em todas as requisições protegidas.
- **bcryptjs** — utilizado para hash de senhas com fator de custo 12, garantindo que senhas nunca sejam armazenadas em texto puro no banco de dados.
- **helmet** — middleware que define headers HTTP seguros automaticamente, protegendo contra ataques como clickjacking, XSS e sniffing de conteúdo (OWASP A05).
- **cors** — configurado para controlar quais origens podem consumir a API.
- **express-rate-limit** — implementado globalmente e com limite mais restrito nas rotas de autenticação (5 tentativas a cada 15 minutos), mitigando ataques de força bruta (OWASP A07).
- O tamanho máximo do corpo das requisições foi limitado a 10kb para prevenir ataques de payload excessivo.

### Documentação
- **Swagger** (swagger-jsdoc + swagger-ui-express) — documentação automática gerada a partir de comentários JSDoc nas rotas. Acessível em `/api/docs` com suporte a autenticação Bearer para testar endpoints protegidos diretamente pela interface.

### Testes
- **Jest** — framework de testes escolhido pela integração nativa com Node.js, suporte a mocks e relatórios detalhados.
- **Supertest** — biblioteca para simulação de requisições HTTP nos testes de integração, permitindo testar os endpoints sem necessidade de um servidor em execução separado.
- Foram escritos testes de integração cobrindo todos os endpoints da aplicação, incluindo cenários de sucesso, erro de validação, autenticação inválida (401) e recursos não encontrados (404).

### Containerização
- **Docker** — cada serviço (API, MongoDB e PostgreSQL) roda em um container isolado, garantindo portabilidade e reprodutibilidade do ambiente.
- **docker-compose** — utilizado para orquestração dos três serviços, com healthchecks configurados para garantir que a API só inicie após os bancos estarem prontos, e volumes persistentes para os dados.
- A execução do projeto é feita exclusivamente via `docker compose up --build`, sem dependência de ambiente local além do Docker.

### Variáveis de Ambiente
- Todas as configurações sensíveis (URIs de banco, segredo JWT, credenciais) são gerenciadas via arquivo `.env` com a biblioteca `dotenv`, nunca expostas no código-fonte. Um arquivo `.env.example` é fornecido como referência.

---

## Estrutura do Projeto

```
minha-api/
├── src/
│   ├── config/        # Conexões de banco e Swagger
│   ├── controllers/   # Lógica de negócio
│   ├── middlewares/   # JWT e rate limiter
│   ├── models/        # Schemas Mongoose e Models Sequelize
│   └── routes/        # Definição dos endpoints
├── tests/             # Testes de integração
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── jest.config.js
└── server.js
```

---

## Como Executar

```bash
# 1. Copie o arquivo de ambiente
cp .env.example .env

# 2. Suba todos os serviços
docker compose up --build

# 3. Acesse a documentação
# http://localhost:3001/api/docs
```

## Como Rodar os Testes

```bash
docker compose run --rm api npx jest --runInBand --forceExit
```

---

## Endpoints Disponíveis

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | /api/auth/register | Registra usuário | ❌ |
| POST | /api/auth/login | Autentica e retorna JWT | ❌ |
| GET/POST | /api/carros | Lista e cria carros | ✅ |
| GET/PUT/DELETE | /api/carros/:id | Busca, atualiza e remove carro | ✅ |
| GET/POST | /api/motos | Lista e cria motos | ✅ |
| GET/PUT/DELETE | /api/motos/:id | Busca, atualiza e remove moto | ✅ |
| GET/POST | /api/marcas | Lista e cria marcas de roupa | ✅ |
| GET/PUT/DELETE | /api/marcas/:id | Busca, atualiza e remove marca | ✅ |
| GET | /api/usuarios | Lista usuários | ✅ |
| GET/PUT/DELETE | /api/usuarios/:id | Busca, atualiza e remove usuário | ✅ |

---

## Práticas de Segurança (OWASP Top 10)

- **A01 – Broken Access Control**: todas as rotas de recursos exigem token JWT válido.
- **A02 – Cryptographic Failures**: senhas hasheadas com bcrypt (custo 12); JWT assinado com segredo forte.
- **A03 – Injection**: Mongoose e Sequelize usam queries parametrizadas, eliminando risco de injection.
- **A05 – Security Misconfiguration**: Helmet configura headers seguros; payload limitado a 10kb.
- **A07 – Identification and Authentication Failures**: rate limiting restrito nas rotas de auth.


### ### ## ### ### ## ### ### ## ### ### ##

Frontend

O frontend foi desenvolvido em React com Tailwind CSS e roda em container Docker servido pelo Nginx.

Portas

ServiçoPortaAcesso


Frontend
8080
http://localhost:8080

Backend (API)
3001
http://localhost:3001

Swagger
3001
http://localhost:3001/api/docs


Como o frontend acessa a API:

O frontend usa a variável de ambiente VITE_API_URL para saber onde está o backend. Em produção via Docker, o Nginx faz proxy reverso de /api para o container api na porta 3000 internamente pela rede app-net, sem expor o backend diretamente ao frontend.

Como subir a aplicação completa
Pré-requisito: ter Docker e Docker Compose instalados.

# 1. Clone o repositório
git clone https://github.com/seu-usuario/minha-api.git
cd minha-api

# 2. Configure o ambiente do backend
cp .env.example .env
# Edite o .env com suas credenciais

# 3. Configure o ambiente do frontend
cp frontend/.env.example frontend/.env

# 4. Suba todos os containers
docker compose up --build
Acesse http://localhost:8080 no navegador. Crie uma conta em Cadastrar, faça login e utilize o sistema completo.
Para parar:
bashdocker compose down