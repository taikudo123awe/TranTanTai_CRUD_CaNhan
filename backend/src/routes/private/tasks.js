const express = require('express');
const {
  getPrivateTasks,
  getPrivateTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  softDeleteTask,
  restoreTask
} = require('../../controllers/taskController');

const router = express.Router();

router.get('/', getPrivateTasks);
router.get('/:id', getPrivateTaskById);
router.post('/', createTask);
router.put('/:id', updateTask);
router.patch('/:id/status', updateTaskStatus);
router.patch('/:id/restore', restoreTask);
router.delete('/:id', softDeleteTask);

module.exports = router;
