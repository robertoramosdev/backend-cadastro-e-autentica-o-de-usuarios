## 🚀 Instalação e Execução

Siga os passos abaixo para rodar o projeto localmente:

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seu-usuario/backend-usuarios-api.git
```

```bash
cd backend-usuarios-api
```

> 🔁 Substitua a URL pelo repositório correto.

---

### 2️⃣ Instalar as dependências

Com **Yarn** (recomendado):

```bash
yarn install
```

Ou com **NPM**:

```bash
npm install
```

---

### 3️⃣ Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/api_test
PORT=3333
JWT_SECRET=supersecret
```

---

### 4️⃣ Subir o banco de dados (PostgreSQL com Docker)

```bash
docker run --name pg-local \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=api_test \
  -p 5432:5432 \
  -d postgres
```

---

### 5️⃣ Executar migrations (Drizzle ORM)

Este projeto utiliza **Drizzle ORM** para gerenciamento do schema do banco de dados.

Gerar migrations:

```bash
npx drizzle-kit generate
```

Executar migrations:

```bash
npx drizzle-kit migrate
```

> 💡 Caso utilize scripts no `package.json`, você pode executar:
>
> ```bash
> yarn drizzle:generate
> yarn drizzle:migrate
> ```
> ou
> ```bash
> npm run drizzle:generate
> npm run drizzle:migrate
> ```

---

### 6️⃣ Executar o projeto

#### Ambiente de desenvolvimento

Com **Yarn**:

```bash
yarn dev
```

Ou com **NPM**:

```bash
npm run dev
```

Servidor disponível em:

```text
http://localhost:3333
```

---

## 🔐 Rotas da API

As rotas abaixo são responsáveis pelo **cadastro** e **autenticação** de usuários.

### 📌 Cadastro de Usuário

- **URL:** `/users/register`
- **Método:** `POST`
- **Descrição:** Realiza o cadastro de um novo usuário na aplicação.

---

### 📌 Autenticação de Usuário

- **URL:** `/users/login`
- **Método:** `POST`
- **Descrição:** Autentica o usuário e retorna os dados de acesso.

---

## 📚 Documentação (Swagger)

A API possui documentação interativa via Swagger.

```text
http://localhost:3333/docs
```

### O que você pode fazer no Swagger:

- Visualizar todos os endpoints
- Ver schemas de request/response
- Testar as rotas diretamente pelo navegador

---

## 🧪 Testes

Os testes são **E2E (End-to-End)**, validando o fluxo real da aplicação.

### Executar testes

Com **Yarn**:

```bash
yarn test
```

Ou com **NPM**:

```bash
npm run test
```

### O que os testes cobrem:

- Cadastro de usuário
- Login com credenciais válidas
- Validação de respostas HTTP

Exemplo de saída esperada:

```text
✓ should register a user
✓ should login with valid credentials
```

---

## 🧠 Padrões Utilizados

- **Controller**: recebe a requisição HTTP
- **Service**: regra de negócio
- **Repository**: acesso a dados
- **DTO + Zod**: validação e tipagem
- **Swagger**: documentação automática
- **Middlewares**: tratamento global de erros

---

## ❤️ Considerações Finais

Este projeto foi estruturado pensando em:

- Escalabilidade
- Clareza de código
- Facilidade de testes
- Padrões profissionais de backend

Sinta-se à vontade para evoluir com:

- Autorização JWT
- Docker Compose
- Healthcheck
- Logger estruturado
- CI/CD

---

## 👤 Autor

Desenvolvido por **Eduardo Ramos** 🚀
