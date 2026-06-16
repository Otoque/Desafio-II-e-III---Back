// Armazenamento em memória (substitui banco de dados)
let tasks = [];
let nextId = 1;

const TaskModel = {
  // Retorna todas as tarefas
  findAll() {
    return tasks;
  },

  // Busca tarefa por ID
  findById(id) {
    return tasks.find((task) => task.id === id);
  },

  // Cria nova tarefa
  create(title) {
    const task = { id: nextId++, title };
    tasks.push(task);
    return task;
  },

  // Atualiza tarefa existente
  update(id, title) {
    const task = tasks.find((task) => task.id === id);
    if (!task) return null;
    task.title = title;
    return task;
  },

  // Remove tarefa
  delete(id) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
};

module.exports = TaskModel;
