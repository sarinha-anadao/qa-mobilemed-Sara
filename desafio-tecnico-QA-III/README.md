📋 **Teste Técnico - QA: Plataforma Médica de Gestão de Pacientes e Exames**

🎯 **Sobre o Projeto**

Como profissional da área médica,  
Preciso de uma plataforma completa para registrar e consultar informações de pacientes e seus exames de imagem,  
Para que eu possa gerenciar o histórico clínico de forma segura, organizada e eficiente.

Este projeto é uma aplicação full-stack desenvolvida com **NestJS** (backend) e **Angular** (frontend), integrada a um banco de dados **PostgreSQL**. A aplicação implementa autenticação JWT, paginação, validações de negócio e está pronta para ser testada em diferentes cenários de uso.

⸻

🔧 **Funcionalidades da Plataforma**

A aplicação oferece as seguintes funcionalidades:

- **Autenticação de usuários** com JWT
- **Cadastro e consulta de pacientes** com validação de documento único
- **Cadastro e consulta de exames médicos** com modalidades DICOM
- **Idempotência no cadastro de exames** para evitar duplicações em caso de reenvio
- **Paginação** nas listagens de pacientes e exames
- **Interface responsiva** com Angular Material
- **Documentação interativa da API** com Swagger

⸻

📦 **Endpoints Disponíveis**

A API REST disponibiliza os seguintes endpoints:

**Autenticação:**
- `POST /auth/login` - Autenticação de usuário

**Pacientes:**
- `POST /pacientes` - Cadastro de novo paciente
- `GET /pacientes?page=x&pageSize=y` - Listagem paginada de pacientes

**Exames:**
- `POST /exames` - Cadastro de novo exame
- `GET /exames?page=x&pageSize=y` - Listagem paginada de exames

A documentação completa da API está disponível em `http://localhost:3000/docs` após iniciar o backend.

⸻

✅ **Regras de Negócio Implementadas**

A aplicação implementa as seguintes validações e regras:

- O **documento do paciente** deve ser único no sistema
- A **idempotencyKey do exame** garante que requisições duplicadas não criem múltiplos registros
- Não é permitido cadastrar exame para paciente inexistente
- Todos os campos obrigatórios são validados no backend e frontend
- As modalidades DICOM suportadas são: `CR, CT, DX, MG, MR, NM, OT, PT, RF, US, XA`
- Requisições simultâneas com mesma idempotencyKey resultam em apenas um registro criado

⸻

🚀 **Como Rodar o Projeto**

### **Pré-requisitos**

Certifique-se de ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior)
- **npm** (geralmente instalado junto com Node.js)
- **Docker** e **Docker Compose**
- **Git**

### **Passo 1: Clonar o Repositório**

```bash
git clone <url-do-repositorio>
cd qa
```

### **Passo 2: Subir o Banco de Dados**

Inicie o container do PostgreSQL usando Docker Compose:

```bash
docker-compose up -d
```

Isso irá criar um container PostgreSQL com as seguintes configurações:
- **Usuário:** mobilemed
- **Senha:** mob@teste
- **Banco de dados:** mobilemed
- **Porta:** 5432

Para verificar se o container está rodando:

```bash
docker ps
```

### **Passo 3: Configurar e Iniciar o Backend**

Navegue até a pasta do backend:

```bash
cd backend
```

Crie o arquivo de configuração `.env` a partir do exemplo:

```bash
cp .env.example .env.development
```

> **Nota:** O arquivo `.env.example` já contém as configurações padrão que correspondem ao docker-compose.yml. Se necessário, você pode ajustar as variáveis de ambiente no arquivo `.env.development`.

Instale as dependências:

```bash
npm install
```

Execute as migrations para criar as tabelas no banco de dados:

```bash
npm run db:migrate
```

Execute os seeds para popular o banco com dados iniciais:

```bash
npm run db:seed
```

Inicie o servidor de desenvolvimento:

```bash
npm run start:dev
```

O backend estará disponível em: **http://localhost:3000**  
A documentação da API (Swagger) estará em: **http://localhost:3000/docs**

### **Passo 4: Configurar e Iniciar o Frontend**

Abra um novo terminal e navegue até a pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

O frontend estará disponível em: **http://localhost:4200**

⸻

⚙️ **Variáveis de Ambiente**

O backend utiliza variáveis de ambiente para configuração. Um arquivo `.env.example` está disponível em `backend/.env.example` com as seguintes configurações:

| Variável | Descrição | Valor Padrão |
|----------|-----------|--------------|
| `NODE_ENV` | Ambiente da aplicação | `development` |
| `PORT` | Porta da aplicação (produção) | `3000` |
| `DB_HOST` | Host do banco de dados | `localhost` |
| `DB_PORT` | Porta do banco de dados | `5432` |
| `DB_USERNAME` | Usuário do banco de dados | `mobilemed` |
| `DB_PASSWORD` | Senha do banco de dados | `mob@teste` |
| `DB_DATABASE` | Nome do banco de dados | `mobilemed` |
| `DB_LOGGING` | Habilitar logs do TypeORM | `false` |
| `JWT_SECRET` | Chave secreta para JWT | - |
| `JWT_EXPIRATION_SECONDS` | Tempo de expiração do token | `86400` (24h) |
| `BCRYPT_SALT_ROUNDS` | Rounds do bcrypt | `10` |
| `TIME_ZONE` | Timezone da aplicação | `America/Sao_Paulo` |

> **Importante:** Em produção, certifique-se de alterar o `JWT_SECRET` para uma chave forte e única.

⸻

🔐 **Credenciais de Acesso**

Após executar os seeds, um usuário padrão será criado com as seguintes credenciais:

- **Email:** adm@gmail.com
- **Senha:** muka123

Use estas credenciais para fazer login na aplicação.

⸻

🏗️ **Arquitetura e Stack Tecnológico**

**Backend:**
- NestJS (Framework Node.js)
- TypeORM (ORM para PostgreSQL)
- JWT para autenticação
- Swagger para documentação
- Clean Architecture (Domain, Application, Infrastructure, Presentation)
- Migrations e Seeds automáticos

**Frontend:**
- Angular 19
- Angular Material (UI Components)
- RxJS para programação reativa
- Guards para proteção de rotas
- Interceptors para tratamento de requisições

**Banco de Dados:**
- PostgreSQL 17
- Docker para ambiente isolado

⸻

📂 **Estrutura do Projeto**

```
qa/
├── backend/               # API NestJS
│   ├── src/
│   │   ├── domain/       # Entidades e regras de negócio
│   │   ├── application/  # Casos de uso e serviços
│   │   ├── infrastructure/  # Banco de dados, repositories
│   │   └── presentation/ # Controllers e DTOs
│   ├── .env.example      # Exemplo de configuração
│   └── package.json
├── frontend/             # Aplicação Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/   # Páginas da aplicação
│   │   │   ├── services/  # Serviços de integração
│   │   │   └── shared/  # Componentes compartilhados
│   └── package.json
└── docker-compose.yml    # Configuração do banco de dados
```

⸻

🔄 **Comandos Úteis**

**Backend:**
```bash
npm run start:dev      # Inicia o servidor em modo desenvolvimento
npm run build          # Compila o projeto
npm run db:migrate     # Executa migrations
npm run db:seed        # Popula o banco com dados iniciais
npm run test           # Executa testes
```

**Frontend:**
```bash
npm start              # Inicia o servidor de desenvolvimento
npm run build          # Compila para produção
npm test               # Executa testes
```

**Docker:**
```bash
docker-compose up -d   # Sobe o banco de dados
docker-compose down    # Para e remove o container
docker-compose logs    # Visualiza logs do container
```

⸻

💡 **Observações Importantes**

- A aplicação utiliza CORS habilitado para facilitar o desenvolvimento
- As senhas são criptografadas com bcrypt antes de serem armazenadas
- O backend valida todos os dados recebidos usando class-validator
- A idempotencyKey é gerada automaticamente no frontend usando UUID v4
- Todas as entidades possuem campos de auditoria (createdAt, updatedBy, etc)
- O sistema suporta requisições concorrentes de forma segura com transações ACID

⸻

✨ **Pronto para Testar!**

A aplicação está completamente funcional e pronta para testes de qualidade. Explore as funcionalidades, teste os diferentes cenários de uso e valide se o sistema atende aos requisitos de uma plataforma médica robusta e confiável.

Bons testes! 🚀
