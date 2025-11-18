const tasksService = require('../services/tasksService');

exports.createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const task = await tasksService.create({ title, description });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.getAllTasks = async (req, res, next) => {
  try {
    const tasks = await tasksService.findAll();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const task = await tasksService.findById(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, description, status } = req.body;
    const updated = await tasksService.update(id, { title, description, status });
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await tasksService.remove(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
