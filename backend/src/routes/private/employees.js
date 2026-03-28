const express = require('express');
const {
  getPrivateEmployees,
  getPrivateEmployeeById,
  createEmployee,
  updateEmployee,
  updateEmployeeStatus
} = require('../../controllers/employeeController');

const router = express.Router();

router.get('/', getPrivateEmployees);
router.get('/:id', getPrivateEmployeeById);
router.post('/', createEmployee);
router.put('/:id', updateEmployee);
router.patch('/:id/status', updateEmployeeStatus);

module.exports = router;
