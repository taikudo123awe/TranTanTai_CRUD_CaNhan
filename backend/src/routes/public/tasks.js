const express = require('express');
const {
  getPublicTasks,
  getPublicTaskById
} = require('../../controllers/taskController');

const router = express.Router();

router.get('/', getPublicTasks);
router.get('/:id', getPublicTaskById);

module.exports = router;
