# 🚀 User Management API

Uma API RESTful completa para cadastro, listagem, autenticação e gerenciamento de usuários. Este projeto foi desenvolvido com o objetivo de relembrar, fixar e aprofundar os conceitos de backend e banco de dados relacionais aprendidos no curso técnico do **SENAI Osasco**.

## 🛠️ Tecnologias Utilizadas

* **Node.js** (Versão LTS)
* **Express** (Framework Web)
* **MariaDB** (Banco de Dados Relacional)
* **HeidiSQL** (Interface de Gerenciamento do Banco)
* **Mysql2/Promise** (Driver de conexão com suporte a Async/Await)
* **Dotenv** (Gerenciamento de variáveis de ambiente)
* **Cors** & **Body-Parser** (Middlewares auxiliares)

## 📁 Estrutura do Projeto

```text
├── routes/
│   └── users.js        # Rotas e regras de negócio do CRUD
├── .env                # Variáveis de ambiente locais (ignorado no Git)
├── .env.example        # Modelo de variáveis de ambiente para configuração
├── .gitignore          # Arquivos ignorados pelo Git (node_modules, .env)
├── database.js         # Configuração do Pool de conexão com o MariaDB
├── package.json        # Dependências e scripts do projeto
└── server.js           # Ponto de entrada (Bootstrap da API)
```

## 🗄️ Estrutura do Banco de Dados (MariaDB)

Execute o comando SQL abaixo no seu HeidiSQL para criar a tabela necessária para o projeto:

```sql
CREATE TABLE users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## ⚙️ Como Configurar e Rodar o Projeto

### 1. Clonar o Repositório
```bash
git clone https://github.com
cd seu-repositorio
```

### 2. Instalar as Dependências
```bash
npm install
```

### 3. Configurar as Variáveis de Ambiente
Crie um arquivo chamado `.env` na raiz do projeto (utilize o arquivo `.env.example` como base) e preencha com as credenciais do seu banco de dados local:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_DATABASE=register_users
DB_PORT=3306
```

### 4. Inicializar o Servidor
Para rodar o projeto em modo de desenvolvimento com o `nodemon`:
```bash
npm run dev
```
*(Ou `node server.js` caso não tenha o nodemon configurado nos scripts).*

O servidor iniciará na porta **3000** -> `http://localhost:3000`

## 📡 Rotas da API

| Método | Endpoint | Descrição | Corpo da Requisição (JSON) |
| :--- | :--- | :--- | :--- |
| **POST** | `/users/register` | Cadastra um novo usuário | `name`, `email`, `phone`, `password` |
| **POST** | `/users/login` | Autentica um usuário | `email`, `password` |
| **GET** | `/users` | Lista todos os usuários cadastrados | Nenhum |
| **GET** | `/users/:id` | Busca um usuário específico pelo ID | Nenhum |
| **PUT** | `/users/:id` | Atualiza os dados de um usuário | `name`, `email`, `phone` |
| **DELETE**| `/users/:id` | Remove um usuário do sistema | Nenhum |

## 🚀 Próximos Passos (Melhorias Futuras)
* [ ] Implementar criptografia de senhas com **Bcrypt**.
* [ ] Gerar Tokens **JWT (JSON Web Token)** para controle de sessão na rota de login.
* [ ] Criar validações de campos mais robustas nas rotas.
* [ ] Desenvolver a interface Front-End para consumir esta API.

---
Desenvolvido com 💻 por André Doria.
