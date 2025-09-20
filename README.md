# Node.js Native API

Uma API REST completa construída com **Node.js puro** (sem frameworks) para demonstrar os fundamentos do desenvolvimento backend.

## 🚀 Funcionalidades

- ✅ **CRUD completo** de usuários (Create, Read, Update, Delete)
- ✅ **Sistema de roteamento personalizado** com regex e named groups
- ✅ **Middleware customizado** para parsing de JSON
- ✅ **Persistência de dados** em arquivo JSON
- ✅ **Extração de parâmetros** de URL (`/users/:id`)
- ✅ **Query parameters** (`?search=Diego&page=2`)
- ✅ **Status codes HTTP** apropriados

## 📁 Estrutura do Projeto

```
├── src/
│   ├── server.js              # Servidor HTTP principal
│   ├── routes.js              # Definição das rotas
│   ├── database.js            # Classe para manipulação de dados
│   ├── middlewares/
│   │   └── json.js            # Middleware para parsing de JSON
│   └── utils/
│       ├── build-route-path.js    # Construção de rotas com regex
│       └── extrect-query-params.js # Extração de query parameters
├── db.json                    # Banco de dados em JSON
├── package.json              # Dependências e scripts
└── README.md                 # Documentação
```

## 🛠️ Como executar

### Pré-requisitos
- Node.js (versão 16 ou superior)

### Instalação e execução
```bash
# Clone o repositório
git clone https://github.com/GuilhermeCerutti/nodejs-native-api.git

# Entre no diretório
cd nodejs-native-api

# Execute em modo de desenvolvimento
npm run dev
```

O servidor estará rodando em `http://localhost:3333`

## 📚 Endpoints da API

### **GET** `/users`
Lista todos os usuários
```bash
curl http://localhost:3333/users
```

### **POST** `/users`
Cria um novo usuário
```bash
curl -X POST http://localhost:3333/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@email.com"}'
```

### **PUT** `/users/:id`
Atualiza um usuário existente
```bash
curl -X PUT http://localhost:3333/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"name": "João Santos", "email": "joao.santos@email.com"}'
```

### **DELETE** `/users/:id`
Remove um usuário
```bash
curl -X DELETE http://localhost:3333/users/USER_ID
```

## 🧪 Testando com Insomnia/Postman

1. Importe a collection ou configure manualmente os endpoints
2. Use `http://localhost:3333` como base URL
3. Para POST/PUT, configure o header: `Content-Type: application/json`

## 🏗️ Arquitetura

### Roteamento Personalizado
- Sistema de rotas baseado em regex
- Suporte a parâmetros nomeados (`:id`)
- Extração automática de query parameters

### Middleware
- Parsing de JSON customizado
- Tratamento de requisições assíncronas

### Persistência
- Dados armazenados em arquivo JSON
- Operações síncronas com o sistema de arquivos

## 🎯 Objetivos do Projeto

Este projeto foi desenvolvido para demonstrar:
- Fundamentos do Node.js sem dependências externas
- Implementação de servidor HTTP do zero
- Padrões REST e boas práticas de API
- Arquitetura modular e separação de responsabilidades

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

---

**Desenvolvido com ❤️ usando Node.js puro -> Rocketseat**
