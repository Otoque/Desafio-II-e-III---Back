const TaskModel = require("../models/taskModel");

const TaskController = {
  // GET /tasks — lista todas as tarefas
  getAll(req, res) {
    const tasks = TaskModel.findAll();
    res.json(tasks);
  },

  // POST /tasks — cria nova tarefa
  create(req, res) {
    const { title } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "O título é obrigatório." });
    }

    const task = TaskModel.create(title.trim());
    res.status(201).json(task);
  },

  // PUT /tasks/:id — atualiza tarefa
  update(req, res) {
    const id = parseInt(req.params.id);
    const { title } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "O título é obrigatório." });
    }

    const task = TaskModel.update(id, title.trim());
    if (!task) {
      return res.status(404).json({ error: "Tarefa não encontrada." });
    }

    res.json(task);
  },

  // DELETE /tasks/:id — remove tarefa
  delete(req, res) {
    const id = parseInt(req.params.id);
    const deleted = TaskModel.delete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Tarefa não encontrada." });
    }

    res.json({ message: "Tarefa removida com sucesso." });
  },
};

module.exports = TaskController;
