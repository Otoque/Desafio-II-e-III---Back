const express = require("express");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());                  // Permite requisições do app mobile
app.use(express.json());          // Lê corpo das requisições como JSON

// Rotas
app.use("/tasks", taskRoutes);

// Rota raiz para verificar se o servidor está rodando
app.get("/", (req, res) => {
  res.json({ message: "API de Tarefas funcionando!" });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
