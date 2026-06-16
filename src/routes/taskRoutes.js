const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/taskController");

// Listar todas as tarefas
router.get("/", TaskController.getAll);

// Criar nova tarefa
router.post("/", TaskController.create);

// Atualizar tarefa por ID
router.put("/:id", TaskController.update);

// Deletar tarefa por ID
router.delete("/:id", TaskController.delete);

module.exports = router;
