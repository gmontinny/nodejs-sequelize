# E-commerce CRUD API

Este projeto é uma simulação de uma API de e-commerce robusta, construída com Node.js, Sequelize (ORM) e PostgreSQL. A aplicação segue as melhores práticas de desenvolvimento, incluindo uma arquitetura em camadas bem definida, autenticação JWT e documentação interativa com Swagger.

## 🚀 Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript server-side.
- **Express**: Framework web para Node.js.
- **Sequelize**: ORM (Object-Relational Mapping) para Node.js, utilizado para interagir com o PostgreSQL.
- **PostgreSQL**: Banco de dados relacional.
- **JWT (JSON Web Token)**: Utilizado para a camada de segurança e autenticação.
- **Swagger**: Utilizado para documentar e testar a API.
- **Docker & Docker Compose**: Para containerização da aplicação e do banco de dados.
- **BcryptJS**: Para hashing de senhas.

## 🏗️ Arquitetura do Projeto

O projeto segue uma arquitetura em camadas para garantir a separação de responsabilidades e facilitar a manutenção:

- **Models**: Definem a estrutura dos dados e as associações entre as entidades do banco de dados.
- **Controllers**: Gerenciam as requisições HTTP, processam os dados e retornam as respostas.
- **Services**: Contêm a lógica de negócio da aplicação, desacoplando-a dos controllers.
- **Routes**: Definem os endpoints da API e vinculam as rotas aos controllers correspondentes.
- **Middlewares**: Funções intermediárias, como a verificação de tokens JWT para rotas protegidas.
- **Config**: Configurações da aplicação, como conexão com o banco de dados e definições do Swagger.

## 🛠️ Como Executar o Projeto

### Pré-requisitos

- Docker
- Docker Compose

### Passos para rodar

1.  **Clonar o repositório**:
    ```bash
    git clone <url-do-repositorio>
    cd node-sequelize
    ```

2.  **Executar com Docker Compose**:
    O comando abaixo irá construir a imagem da aplicação Node.js e iniciar os containers do app e do banco de dados PostgreSQL.
    ```bash
    docker-compose up --build
    ```

    > **Importante**: Se você optar por rodar a aplicação localmente (fora do Docker) usando `npm run dev`, altere no seu arquivo `.env` o valor de `DB_HOST=postgres` para `DB_HOST=localhost`. O erro `ENOTFOUND postgres` ocorre quando a aplicação tenta resolver o nome do serviço Docker fora da rede interna do Docker.

3.  **Acessar a API**:
    A aplicação estará rodando em `http://localhost:3000`.

4.  **Documentação Swagger**:
    Acesse `http://localhost:3000/api-docs` para visualizar e testar todos os endpoints disponíveis na API de forma interativa.

## 📖 Como usar o Swagger

Para testar a API através do Swagger, siga este fluxo obrigatório de autenticação:

1.  **Registro**: Vá até a seção `Auth` e utilize o endpoint `POST /register` para criar um novo usuário.
2.  **Login**: Utilize o endpoint `POST /login` com as credenciais criadas. A resposta retornará um `token` (Access Token) e um `refreshToken`.
3.  **Autorização**: No topo da página do Swagger, clique no botão **"Authorize"** (ícone de cadeado).
4.  **Configuração do Token**: No campo "Value", digite `Bearer ` seguido do seu access token (Ex: `Bearer eyJhbGci...`). Clique em **"Authorize"** e depois em **"Close"**.
5.  **Renovação de Token**: O `token` tem validade curta (15 minutos). Quando expirar, utilize o endpoint `POST /refresh-token` enviando o seu `refreshToken` no corpo para obter um novo par de tokens sem precisar logar novamente.
6.  **Testar**: Agora todas as rotas protegidas estarão liberadas.

## 🔐 Autenticação e Segurança

*   **Access Token (JWT)**: Utilizado para autenticar cada requisição. Expira em 15 minutos por segurança.
*   **Refresh Token**: Um UUID único armazenado no banco de dados, utilizado para gerar novos Access Tokens. Expira em 7 dias.
*   **BcryptJS**: As senhas dos usuários são criptografadas antes de serem salvas no banco de dados através de Hooks do Sequelize.
*   **Middlewares**: Um middleware de autenticação verifica a validade do token em cada requisição protegida.

## 🗄️ Banco de Dados e Integridade

### Inicialização
O banco de dados é inicializado automaticamente com o script localizado em `scripts/e-commece.sql` através do volume mapeado no Docker Compose. O Sequelize também está configurado para sincronizar os modelos (`sync({ alter: true })`) durante o desenvolvimento.

### Regras de Chaves Estrangeiras (Integridade Referencial)
O sistema utiliza restrições de integridade rigorosas. Para realizar inserções via API ou scripts, respeite a ordem de precedência das entidades:

1.  **Entidades Base**: Crie primeiro `Users`, `Roles`, `Categories`, `Tags`, `Coupons` e `Product Statuses`.
2.  **Entidades Dependentes**:
    *   `Products` (requer um `Product Status`).
    *   `Sales Orders` (requer um `User` e uma `Session`).
    *   `Order Products` (requer uma `Order` e os dados do produto).
    *   `Cc Transactions` (requer uma `Order`).

### Regras de Deleção
*   **Restrição (No Action)**: Não é permitido deletar um registro "pai" (ex: um Usuário) se existirem registros "filhos" vinculados (ex: Pedidos).
*   **Boas Práticas**: Para manter a integridade histórica de um e-commerce, utilize a desativação de registros (campo `active: false`) em vez da exclusão física.
