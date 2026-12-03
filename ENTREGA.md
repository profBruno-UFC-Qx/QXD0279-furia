# :package: Entrega Final

## :computer: Como executar o projeto

### Pré-requisitos

- Node.js 22 ou superior e npm
- Docker e Docker Compose
- PostgreSQL 15 (também pode ser iniciado pelo Docker Compose)
- MinIO para armazenamento dos documentos enviados

### 1. Configurar e iniciar os serviços

Na pasta `backend`, crie um arquivo `.env` com as configurações abaixo, ajustando usuário e senha conforme o seu ambiente:

```env
DB_HOST=localhost
DB_NAME=avaliae_db
DB_USER=narciso
DB_PASSWORD=123
DATABASE_URL=postgres://narciso:123@localhost:5432/avaliae_db

JWT_SECRET=gere_um_segredo_forte

MINIO_ENDPOINT=localhost
MINIO_PORT=9000
MINIO_USE_SSL=false
MINIO_ACCESS_KEY=admin
MINIO_SECRET_KEY=admin123
MINIO_BUCKET_NAME=avaliae-docs
```

Inicie PostgreSQL e MinIO:

```bash
cd backend
docker compose up -d
```

Instale as dependências, aplique as migrações e execute o seed:

```bash
cd backend
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

O backend ficará disponível em `http://localhost:9876`.

### 2. Executar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

O frontend ficará disponível em `http://localhost:3000`.

### 3. Comandos úteis

- Frontend: `npm run build` para gerar o build de produção e `npm run preview` para visualizá-lo.
- Backend: `npm run build` para compilar e `npm start` para executar o código compilado.
- Administração do MinIO: `http://localhost:9001`.

## :key: Credenciais de acesso para teste

O seed cria usuários fictícios com a senha comum `12345678`. Os perfis podem ser testados com os seguintes exemplos:

| Papel         | Login                  | Senha      |
| ------------- | ---------------------- | ---------- |
| Estudante     | `aluno100@avaliae.com` | `12345678` |
| Professor     | `prof112@avaliae.com`  | `12345678` |
| Administrador | `admin124@avaliae.com` | `12345678` |

Também é possível criar novas contas de estudante ou professor por meio da rota `POST /auth/register`. O registro exige a seleção de `student` ou `teacher` no payload.

## :robot: Uso de ferramentas de Inteligência Artificial

Foi utilizado o GitHub Copilot no desenvolvimento e na aceleração do projeto. A ferramenta auxiliou na:
-  Implementação de códigos repetitivos (existiam muitas entidades e muitas operações CRUD que acabavam se repetindo muito pelo projeto)
-  Revisão de código
-  Entendimento de especificações do vuetify
-  Migração do typeORM para prismaORM
-  Preparação da documentação técnica e no preenchimento deste documento de entrega.
-  Estudo de benefícios e contras de determinadas escolhas arquiteturais

## :construction: Maiores dificuldades encontradas

- Lidar com tabelas diferentes de estudante e professor buscando evitar consultas desnecessarias ao banco de dados
- Organização arquitetural do projeto e rotas
- Organização do upload de documentos e armazenamento no MinIO.
- Personalizar componentes do vuetify

## :warning: Limitações conhecidas

- Qualquer pessoa pode se cadastrar como professor ou como aluno.
- O cadastro público aceita os papéis `student` e `teacher`; a criação administrativa de usuários dependem da execução do `npm run db:seed`.
- Os exemplos do seed usam URLs externas para alguns documentos fictícios e não representam arquivos enviados de fato.
- Não há testes automatizados completos para frontend e backend.


## :desktop_computer: Tecnologias e frameworks utilizados

**Frontend:**

- Vue 3
- Vite
- TypeScript
- Vuetify
- Pinia
- Vue Router
- ESLint
- Sass
- Axios ou serviço HTTP utilizado nas integrações da pasta `src/api`
- Fontsource e Material Design Icons

**Backend:**

- Node.js
- TypeScript
- Express 5
- PostgreSQL 15
- Prisma ORM
- Zod
- JSON Web Token (JWT)
- bcrypt
- Docker e Docker Compose
- MinIO compatível com Amazon S3
- Multer
- CORS

## :shipit: Operações implementadas para cada entidade da aplicação

| Entidade   |            Criação            |                   Leitura                    |          Atualização          |            Remoção             |
| ---------- | :---------------------------: | :------------------------------------------: | :---------------------------: | :----------------------------: |
| Usuário    |   Registro via autenticação   |   Listagem, busca por ID e perfil próprio    | Atualização do perfil próprio |   Remoção por administrador    |
| Estudante  |  No registro como estudante   |           Listagem e busca por ID            |                               |   Remoção por administrador    |
| Professor  |  No registro como professor   |       Listagem, busca por ID e filtros       |                               |   Remoção por administrador    |
| Disciplina |      Criação autenticada      |         Listagem e nomes disponíveis         | Atualização por administrador |   Remoção por administrador    |
| Avaliação  |     Criação por estudante     | Listagem, busca por ID e avaliações próprias |                               |   Remoção por administrador    |
| Documento  | Upload por usuário autorizado |  Listagem, documento próprio e busca por ID  |               —               | Remoção por usuário autorizado |

O projeto implementa CRUD completo para várias entidades, entre elas Usuário, Estudante, Professor, Disciplina e Avaliação.

## :neckbeard: Rotas da API REST utilizadas

| Método HTTP | URL                          | Autorização                           |
| ----------- | ---------------------------- | ------------------------------------- |
| POST        | `/auth/register`             | Pública                               |
| POST        | `/auth/login`                | Pública                               |
| GET         | `/user`                      | Administrador                         |
| GET         | `/user/me`                   | Usuário autenticado                   |
| GET         | `/user/:id`                  | Usuário autenticado                   |
| PUT         | `/user/me`                   | Usuário autenticado                   |
| GET         | `/user/stats`                | Administrador                         |
| GET         | `/user/stats/home`           | Usuário autenticado                   |
| DELETE      | `/user/:id`                  | Administrador                         |
| GET         | `/student`                   | Usuário autenticado                   |
| GET         | `/student/:id`               | Usuário autenticado                   |
| PUT         | `/student/:id`               | Administrador                         |
| DELETE      | `/student/:id`               | Administrador                         |
| GET         | `/teacher?page=1&limit=10`   | Usuário autenticado                   |
| GET         | `/teacher/:id`               | Usuário autenticado                   |
| GET         | `/teacher/filter`            | Usuário autenticado                   |
| PUT         | `/teacher/:id`               | Administrador                         |
| DELETE      | `/teacher/:id`               | Administrador                         |
| GET         | `/discipline/name`           | Pública                               |
| POST        | `/discipline`                | Usuário autenticado                   |
| GET         | `/discipline`                | Usuário autenticado                   |
| PUT         | `/discipline/:id`            | Administrador                         |
| DELETE      | `/discipline/:id`            | Administrador                         |
| POST        | `/avaliacao`                 | Estudante                             |
| GET         | `/avaliacao?page=1&limit=10` | Usuário autenticado                   |
| GET         | `/avaliacao/me`              | Usuário autenticado                   |
| GET         | `/avaliacao/me/count`        | Usuário autenticado                   |
| GET         | `/avaliacao/:id`             | Usuário autenticado                   |
| PUT         | `/avaliacao/:id`             | Administrador                         |
| DELETE      | `/avaliacao/:id`             | Administrador                         |
| POST        | `/document`                  | Estudante, professor ou administrador |
| GET         | `/document`                  | Usuário autenticado                   |
| GET         | `/document/mine`             | Usuário autenticado                   |
| GET         | `/document/:id`              | Usuário autenticado                   |
| DELETE      | `/document/:id`              | Estudante, professor ou administrador |
