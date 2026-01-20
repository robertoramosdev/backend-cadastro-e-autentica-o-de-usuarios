# Backend – Cadastro e Autenticação de Usuários

API backend desenvolvida para **cadastro, autenticação e gerenciamento de usuários**, utilizando boas práticas de segurança, validação de dados e organização de código.

O projeto tem foco em **autenticação via JWT**, criptografia de senhas e estrutura escalável para aplicações modernas.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- TypeScript
- Express
- Drizzle ORM
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt
- Zod
- Swagger

---

## 🔐 Funcionalidades

- Cadastro de usuários
- Autenticação com e-mail e senha
- Criptografia de senhas com bcrypt
- Geração e validação de token JWT
- Validação de dados de entrada
- Documentação interativa com Swagger
- Estrutura preparada para testes automatizados

---

## 📦 Dependências Principais

- express – servidor HTTP
- drizzle-orm – ORM moderno e tipado
- pg – driver PostgreSQL
- jsonwebtoken – autenticação JWT
- bcrypt – hash de senhas
- zod – validação de schemas
- dotenv – variáveis de ambiente

---

## 🧪 Testes

- Vitest
- Supertest

---

## 📄 Documentação da API

A API conta com documentação gerada via **Swagger**, facilitando o teste e entendimento dos endpoints.

Após iniciar o projeto, acesse:

```
http://localhost:PORT/swagger
```

(Substitua `PORT` pela porta configurada no `.env`)

---

## ⚙️ Como rodar o projeto

### 1️⃣ Clone o repositório

```
git clone https://github.com/seu-usuario/backend-cadastro-e-autenticacao-de-usuarios.git
```

### 2️⃣ Acesse a pasta

```
cd backend-cadastro-e-autenticacao-de-usuarios
```

### 3️⃣ Instale as dependências

```
npm install
```

### 4️⃣ Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```
PORT=3333
DATABASE_URL=postgres://usuario:senha@localhost:5432/database
JWT_SECRET=sua_chave_secreta
```

### 5️⃣ Execute o projeto em modo desenvolvimento

```
npm run dev
```

---

## 🧪 Executar os testes

```
npm run test
```

---

## 📌 Status do Projeto

- ✅ Funcional
- 🔐 Foco em autenticação e segurança
- 🧩 Estrutura preparada para expansão

---

## 👤 Autor

Eduardo Ramos  
Desenvolvedor Full Stack
