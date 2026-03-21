# E-commerce CRUD API

Este projeto é uma simulação de uma API de e-commerce robusta, construída com Node.js, Sequelize (ORM) e PostgreSQL. A aplicação segue as melhores práticas de desenvolvimento, incluindo uma arquitetura em camadas bem definida, autenticação JWT e documentação interativa com Swagger.

## 🚀 Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript server-side.
- **Express**: Framework web para Node.js.
- **Sequelize**: ORM (Object-Relational Mapping) para Node.js, configurado com `underscored: true` para mapeamento automático de snake_case.
- **PostgreSQL**: Banco de dados relacional.
- **JWT (JSON Web Token)**: Utilizado para a camada de segurança e autenticação.
- **Swagger**: Utilizado para documentar e testar a API.
- **Docker & Docker Compose**: Para containerização da aplicação e do banco de dados.
- **Kubernetes**: Manifestos para orquestração de containers (Deployment, Service, ConfigMap, Secrets).
- **Terraform**: Infraestrutura como código (IaC) para provisionamento de clusters Kubernetes na AWS (EKS), Azure (AKS) e GCP (GKE).
- **BcryptJS**: Para hashing de senhas.
- **Zod**: Validação de esquemas totalmente internacionalizada para Português Brasil.
- **Axios**: Cliente HTTP para consumir a API externa ViaCEP.

## 🛡️ Validação de Dados com Zod

A aplicação utiliza a biblioteca **Zod** para garantir que os dados enviados para a API (via `body`, `query` ou `params`) estejam corretos antes mesmo de chegarem aos Controllers.

### Internacionalização (i18n)
Todas as mensagens de erro foram traduzidas para **Português Brasil** através de um `ErrorMap` customizado centralizado em `src/utils/zodPortugueseErrorMap.js`. Isso garante que:
- Campos obrigatórios retornem "Este campo é obrigatório".
- Erros de tipo informem o que era esperado (ex: "Esperado texto, mas recebeu número").
- Regras de e-mail, URL e tamanho mínimo/máximo sejam amigáveis ao usuário brasileiro.

### Como funciona?

1.  **Definição de Schemas**: Localizados em `src/validators/`, os schemas definem o formato esperado, tipos de dados (string, number, boolean) e regras de validação.
2.  **Middleware de Validação**: O arquivo `src/middlewares/validate.js` contém uma função que intercepta a requisição e a valida contra o schema Zod correspondente.
3.  **Tradução Global**: O `z.setErrorMap()` é configurado no `src/app.js` para aplicar as traduções em todo o projeto automaticamente.
4.  **Interceptação de Erros**: Se os dados forem inválidos, a API interrompe o processamento e retorna um erro `400 Bad Request` com uma lista detalhada dos campos que falharam.

### Exemplo de Resposta de Erro
```json
{
  "error": "Erro de validação",
  "details": [
    {
      "path": "body.email",
      "message": "Email inválido"
    },
    {
      "path": "body.password",
      "message": "Deve ter no mínimo 6 caracteres"
    }
  ]
}
```

### Vantagens
- **Segurança**: Impede a entrada de dados malformados no banco de dados.
- **Fail-fast**: Erros são detectados logo no início do ciclo da requisição.
- **Robustez**: O sistema trata erros internos no validador (como objetos nulos ou indefinidos), garantindo que a API sempre responda com um erro 400 estruturado em vez de falhas 500.
- **Flexibilidade**: Suporte a atualizações parciais (`PUT`) com validação de campos mínimos e permissão de campos extras controlados via `.passthrough()`.
- **Documentação Implícita**: Os schemas servem como uma definição clara do contrato de cada endpoint.

## 🏗️ Arquitetura do Projeto

O projeto segue uma arquitetura em camadas para garantir a separação de responsabilidades e facilitar a manutenção:

- **Models**: Definem a estrutura dos dados e as associações entre as entidades do banco de dados.
- **Controllers**: Gerenciam as requisições HTTP, processam os dados e retornam as respostas.
- **Validators**: Camada de validação baseada em Zod para assegurar que os dados recebidos seguem o contrato esperado.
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

### Executar no Kubernetes (k8s)

Os arquivos de manifesto estão localizados na pasta `/k8s`.

1. **Criar os recursos de configuração**:
   ```bash
   kubectl apply -f k8s/config.yaml
   ```

2. **Subir o banco de dados**:
   ```bash
   kubectl apply -f k8s/postgres.yaml
   ```

3. **Subir a aplicação**:
   *(Lembre-se de atualizar a imagem no arquivo `k8s/app.yaml` para sua imagem no registro)*
   ```bash
   kubectl apply -f k8s/app.yaml
   ```

### Infraestrutura com Terraform

As configurações para provisionar clusters Kubernetes estão em `/terraform`:

- **AWS (EKS)**: `terraform/aws`
- **Azure (AKS)**: `terraform/azure`
- **Google Cloud (GKE)**: `terraform/gcp`

Para usar, acesse a pasta desejada, execute `terraform init` e `terraform apply`.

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
*   **Rate Limiting**: Implementado para proteger a API contra ataques de força bruta e abuso.
    *   **Geral**: Limite de 100 requisições a cada 15 minutos por IP.
    *   **Autenticação**: Limite rigoroso de 10 tentativas de login ou registro por hora por IP.

## 🗄️ Banco de Dados e Integridade

### Modelo Entidade-Relacionamento (DER)

Abaixo está a representação visual das entidades e seus respectivos relacionamentos no banco de dados.

![Diagrama de Entidade Relacionamento](./der.png)

#### Descrição das Entidades e Relacionamentos:

- **Endereços, Clientes e Fornecedores (`addresses`, `customers`, `suppliers`)**:
  - `addresses` armazena informações de localização compatíveis com o formato da API ViaCEP.
  - Tanto `customers` quanto `suppliers` possuem um relacionamento (Muitos-para-Um) com `addresses`.
- **Usuários e Funções (`users`, `roles`, `user_roles`)**:
  - Um usuário pode ter múltiplas funções e uma função pode ser atribuída a múltiplos usuários (Muitos-para-Muitos via `user_roles`).
- **Produtos e Status (`products`, `product_statuses`)**:
  - Cada produto possui um status (ex: ativo, inativo, fora de estoque). Um status pode estar associado a vários produtos (Um-para-Muitos).
- **Categorias (`categories`)**:
  - Possui um relacionamento de autorreferência (`parent_id`) para permitir categorias e subcategorias em níveis infinitos.
- **Produtos, Categorias e Tags (`products`, `categories`, `tags`)**:
  - Um produto pode pertencer a várias categorias e ter várias tags (Muitos-para-Muitos via `product_categories` e `product_tags`).
- **Pedidos e Sessões (`sales_orders`, `sessions`, `users`)**:
  - Um pedido é obrigatoriamente vinculado a um usuário e a uma sessão ativa.
- **Itens do Pedido (`order_products`)**:
  - Contém o "snapshot" do produto no momento da compra (sku, preço, nome), vinculado a um pedido (`sales_orders`).
- **Transações de Cartão (`cc_transactions`)**:
  - Armazena os detalhes do processamento de pagamento vinculados a um pedido específico.
- **Cupons (`coupons`)**:
  - Podem ser aplicados a pedidos para conceder descontos.

### 🌐 Integração com ViaCEP
O projeto conta com um serviço dedicado para consumo da API [ViaCEP](https://viacep.com.br/).
- **Endpoint**: `GET /addresses/cep/:cep`
- **Funcionalidade**: Permite buscar automaticamente dados como logradouro, bairro, cidade e UF a partir de um CEP válido.
- **Uso**: Facilita o preenchimento de endereços para `Customers` e `Suppliers`.

### 📋 Padronização de Dados
O Sequelize foi configurado para garantir consistência entre o código e o banco de dados legível:
- **Timestamps**: Os campos `createdAt` e `updatedAt` do Sequelize são mapeados automaticamente para `inserted_at` e `updated_at` no banco.
- **Naming Convention**: A opção `underscored: true` está ativa, convertendo nomes de campos em camelCase para snake_case no SQL (ex: `firstName` vira `first_name`).

### Migrations do Sequelize CLI
O projeto utiliza o **Sequelize CLI** para gerenciar as mudanças no esquema do banco de dados através de migrations, permitindo o versionamento e a integridade do banco em diferentes ambientes.

#### Comandos Principais:

- **Executar Migrations**: Aplica todas as migrations pendentes ao banco de dados.
    ```bash
    npx sequelize-cli db:migrate
    ```

- **Reverter Última Migration**: Desfaz a última migration aplicada com sucesso.
    ```bash
    npx sequelize-cli db:migrate:undo
    ```

- **Reverter Todas as Migrations**: Volta o banco ao estado inicial (Cuidado!).
    ```bash
    npx sequelize-cli db:migrate:undo:all
    ```

- **Resetar Banco de Dados**: Executa o undo de tudo e aplica todas as migrations novamente.
    ```bash
    npx sequelize-cli db:migrate:undo:all ; npx sequelize-cli db:migrate
    ```

- **Gerar Nova Migration**: Cria um arquivo de migration vazio no diretório `migrations/`.
    ```bash
    npx sequelize-cli migration:generate --name nome-da-migration
    ```

#### Fluxo de Trabalho Recomendado:
1. Crie uma nova migration com o comando `migration:generate`.
2. Edite o arquivo gerado em `migrations/` definindo os métodos `up` (o que fazer) e `down` (como desfazer).
3. Execute `npx sequelize-cli db:migrate` para aplicar a mudança.
4. Verifique no banco se as tabelas/campos foram criados corretamente.

> **Dica**: Se estiver rodando via Docker, você pode executar as migrations de dentro do container com:
> `docker exec -it node-app npx sequelize-cli db:migrate`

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
