# Backend - CRUD de Tarefas

## 📋 Descrição

Este projeto consiste em uma API REST desenvolvida com Node.js e Express para realizar operações de CRUD (Create, Read, Update e Delete) de tarefas. A aplicação foi criada para fins acadêmicos, demonstrando a integração entre um backend próprio e um aplicativo mobile desenvolvido em React Native com Expo.

## 🚀 Tecnologias Utilizadas

- Node.js
- Express.js
- CORS
- Nodemon

## 📦 Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Acesse a pasta do projeto:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

## ▶️ Executando o Projeto

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

O servidor será iniciado em:

```text
http://localhost:3000
```

## 📂 Estrutura do Projeto

```text
src/
├── controllers/
│   └── taskController.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
└── server.js
```

## 📡 Endpoints

### Listar todas as tarefas

```http
GET /tasks
```

### Criar uma tarefa

```http
POST /tasks
```

Body:

```json
{
  "title": "Nova tarefa"
}
```

### Atualizar uma tarefa

```http
PUT /tasks/:id
```

Body:

```json
{
  "title": "Tarefa atualizada"
}
```

### Excluir uma tarefa

```http
DELETE /tasks/:id
```

## ⚠️ Observações

- Os dados são armazenados apenas em memória.
- Não há integração com banco de dados.
- Ao reiniciar o servidor, todos os dados cadastrados serão perdidos.
- Projeto desenvolvido para fins educacionais e para demonstrar a construção de uma API REST simples utilizando Node.js e Express.

## 👨‍💻 Autor

**Nicolas Tavares**

Estudante de Análise e Desenvolvimento de Sistemas.
Projeto desenvolvido como atividade acadêmica para integração entre backend próprio e aplicativo mobile em React Native.
