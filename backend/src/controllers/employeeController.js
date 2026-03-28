const employeeService = require('../services/employeeService');

const getPublicEmployees = async (_req, res) => {
  try {
    const employees = await employeeService.listPublicEmployees();
    return res.json(employees);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch employees', error: err.message });
  }
};

const getPublicEmployeeById = async (req, res) => {
  try {
    const employee = await employeeService.getPublicEmployeeById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    return res.json(employee);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch employee', error: err.message });
  }
};

const getPrivateEmployees = async (_req, res) => {
  try {
    const employees = await employeeService.listPrivateEmployees();
    return res.json(employees);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch employees', error: err.message });
  }
};

const getPrivateEmployeeById = async (req, res) => {
  try {
    const employee = await employeeService.getPrivateEmployeeById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    return res.json(employee);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch employee', error: err.message });
  }
};

const createEmployee = async (req, res) => {
  try {
    const { uname, Employeename, password, isactive } = req.body || {};
    if (!uname || !Employeename || !password) {
      return res.status(400).json({ message: 'uname, Employeename and password are required' });
    }

    const result = await employeeService.createEmployee({
      uname,
      Employeename,
      password,
      isactive
    });

    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.status(201).json(result.employee);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create employee', error: err.message });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { uname, Employeename, password, isactive } = req.body || {};
    const result = await employeeService.updateEmployee({
      id: req.params.id,
      uname,
      Employeename,
      password,
      isactive
    });

    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.json(result.employee);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update employee', error: err.message });
  }
};

const updateEmployeeStatus = async (req, res) => {
  try {
    const { isactive } = req.body || {};
    if (isactive === undefined) {
      return res.status(400).json({ message: 'isactive is required' });
    }

    const result = await employeeService.updateEmployeeStatus({
      id: req.params.id,
      isactive
    });
    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    return res.json(result.employee);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update employee status', error: err.message });
  }
};

module.exports = {
  getPublicEmployees,
  getPublicEmployeeById,
  getPrivateEmployees,
  getPrivateEmployeeById,
  createEmployee,
  updateEmployee,
  updateEmployeeStatus
};
