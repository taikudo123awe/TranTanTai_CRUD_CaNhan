const taskService = require('../services/taskService');

const getPublicTasks = async (_req, res) => {
  try {
    const tasks = await taskService.listPublicTasks();
    return res.json(tasks);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
};

const getPublicTaskById = async (req, res) => {
  try {
    const task = await taskService.getPublicTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    return res.json(task);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch task', error: err.message });
  }
};

const getPrivateTasks = async (req, res) => {
  try {
    const tasks = await taskService.listPrivateTasks();
    return res.json(tasks);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
};

const getPrivateTaskById = async (req, res) => {
  try {
    const task = await taskService.getPrivateTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    return res.json(task);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch task', error: err.message });
  }
};

const createTask = async (req, res) => {
  try {
    const { task_name, description, status } = req.body || {};
    if (!task_name) {
      return res.status(400).json({ message: 'task_name is required' });
    }

    const result = await taskService.createTask({
      task_name,
      description,
      assigned_by: req.user.id,
      status,
    });

    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.status(201).json(result.task);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create task', error: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { task_name, description, status } = req.body || {};
    const result = await taskService.updateTask({
      id: req.params.id,
      task_name,
      description,
      status
    });

    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.json(result.task);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update task', error: err.message });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body || {};
    if (status === undefined) {
      return res.status(400).json({ message: 'status is required' });
    }

    const result = await taskService.updateTaskStatus({
      id: req.params.id,
      status
    });

    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.json(result.task);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update task status', error: err.message });
  }
};

const softDeleteTask = async (req, res) => {
  try {
    const result = await taskService.softDeleteTask({ id: req.params.id });
    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.json({ message: 'Task soft-deleted', task: result.task });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to soft delete task', error: err.message });
  }
};

const restoreTask = async (req, res) => {
  try {
    if (req.user?.uname !== 'admin') {
      return res.status(403).json({ message: 'Only admin can restore soft-deleted task' });
    }

    const result = await taskService.restoreTask({ id: req.params.id });
    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.json({ message: 'Task restored', task: result.task });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to restore task', error: err.message });
  }
};

module.exports = {
  getPublicTasks,
  getPublicTaskById,
  getPrivateTasks,
  getPrivateTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  softDeleteTask,
  restoreTask
};
