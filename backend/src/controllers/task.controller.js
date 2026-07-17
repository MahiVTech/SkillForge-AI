const prisma = require("../config/db");

async function listTasks(req, res) {
  const tasks = await prisma.task.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "asc" },
  });
  res.json(tasks);
}

async function createTask(req, res) {
  const { title, dueDate } = req.body;
  if (!title) return res.status(400).json({ error: "title is required." });

  const task = await prisma.task.create({
    data: { userId: req.userId, title, dueDate: dueDate ? new Date(dueDate) : null },
  });
  res.status(201).json(task);
}

async function updateTask(req, res) {
  const { id } = req.params;
  const { title, done, dueDate } = req.body;

  const task = await prisma.task.findFirst({ where: { id, userId: req.userId } });
  if (!task) return res.status(404).json({ error: "Task not found." });

  const updated = await prisma.task.update({
    where: { id },
    data: {
      ...(title !== undefined && { title }),
      ...(done !== undefined && { done }),
      ...(dueDate !== undefined && { dueDate: dueDate ? new Date(dueDate) : null }),
    },
  });
  res.json(updated);
}

async function deleteTask(req, res) {
  const { id } = req.params;
  const task = await prisma.task.findFirst({ where: { id, userId: req.userId } });
  if (!task) return res.status(404).json({ error: "Task not found." });

  await prisma.task.delete({ where: { id } });
  res.status(204).send();
}

module.exports = { listTasks, createTask, updateTask, deleteTask };
