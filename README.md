# CardápioOnline - Backend

Backend da plataforma de cardápio digital construído com Express.js, Sequelize e TypeScript.

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 16+
- MySQL 8+
- npm ou yarn

### Instalação

1. Clone o repositório e instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente:

```bash
cp .env-exemplo .env
```

3. Configure seu banco de dados no arquivo `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=seu_password
DB_NAME=cardapio_db
JWT_SECRET=sua_chave_secreta_muito_segura_aqui
```

4. Inicie o servidor em modo desenvolvimento:

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3001`

## 📁 Estrutura do Projeto

```
src/
├── config/              # Configurações (database, swagger)
├── controllers/         # Lógica de negócio
│   └── user/           # Controllers de usuário
├── models/             # Modelos Sequelize
├── routes/             # Definição de rotas
├── middlewares/        # Middlewares Express
├── adapters/           # Adaptadores (Express adapter)
├── __tests__/          # Testes
│   ├── unit/          # Testes unitários
│   └── integration/   # Testes de integração
└── server.ts          # Arquivo principal
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor em modo desenvolvimento com hot reload
- `npm run build` - Compila TypeScript para JavaScript
- `npm start` - Inicia o servidor em produção
- `npm test` - Executa testes unitários
- `npm run test:integration` - Executa testes de integração
- `npm run test:all` - Executa todos os testes

## 📚 Documentação da API

A documentação Swagger está disponível em `http://localhost:3001/api-docs`

### Endpoints Principais

#### Usuários

- `POST /users` - Criar novo usuário
- `GET /users` - Listar todos os usuários (requer autenticação)
- `PUT /users/:id` - Atualizar usuário (requer autenticação)
- `DELETE /users/:id` - Deletar usuário (requer autenticação)

## 🔐 Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. Para acessar rotas protegidas, inclua o token no header:

```
Authorization: Bearer seu_token_aqui
```

## 🗄️ Banco de Dados

### Modelos

- **User** - Usuários do sistema
- **Store** - Lojas/Restaurantes
- **Category** - Categorias de produtos
- **Product** - Produtos do cardápio
- **Order** - Pedidos

### Migrations

As migrações são executadas automaticamente ao iniciar o servidor em modo desenvolvimento.

## 🧪 Testes

### Executar Testes

```bash
# Testes unitários
npm test

# Testes de integração
npm run test:integration

# Todos os testes
npm run test:all
```

### Estrutura de Testes

- Testes unitários em `src/__tests__/unit/`
- Testes de integração em `src/__tests__/integration/`

## 📦 Dependências Principais

- **express** - Framework web
- **sequelize** - ORM para banco de dados
- **mysql2** - Driver MySQL
- **jsonwebtoken** - Autenticação JWT
- **bcryptjs** - Hash de senhas
- **stripe** - Integração de pagamentos
- **nodemailer** - Envio de emails
- **multer** - Upload de arquivos
- **aws-sdk** - Integração com AWS S3

## 🚀 Próximas Funcionalidades

- [ ] Integração com Stripe para pagamentos
- [ ] Upload de imagens para AWS S3
- [ ] Sistema de notificações por email
- [ ] Integração com WhatsApp
- [ ] Dashboard de vendas
- [ ] Relatórios financeiros

## 📝 Padrão de Resposta

Todas as respostas da API seguem o padrão:

```json
{
  "statusCode": 200,
  "body": {
    "message": "Sucesso",
    "data": {}
  }
}
```

## 🤝 Contribuindo

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.
