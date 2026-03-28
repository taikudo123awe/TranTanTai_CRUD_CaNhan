const express = require('express');
const {
  getPublicEmployees,
  getPublicEmployeeById
} = require('../../controllers/employeeController');

const router = express.Router();

router.get('/', getPublicEmployees);
router.get('/:id', getPublicEmployeeById);

module.exports = router;
