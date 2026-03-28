const jwt = require('jsonwebtoken');
const Employee = require('../models/Employee');

const verifyCredentials = async ({ uname, password }) => {
  const employee = await Employee.findOne({ uname });
  if (!employee) {
    return { ok: false, code: 400, message: 'Invalid credentials' };
  }

  if (!employee.isactive) {
    return { ok: false, code: 403, message: 'Employee is inactive' };
  }

  const isMatch = await employee.comparePassword(password);
  if (!isMatch) {
    return { ok: false, code: 400, message: 'Invalid credentials' };
  }

  return { ok: true, employee };
};

const createAccessToken = ({ employee, jwtSecret }) =>
  jwt.sign(
    {
      id: employee._id.toString(),
      uname: employee.uname,
      Employeename: employee.Employeename
    },
    jwtSecret,
    { expiresIn: '1d' }
  );

module.exports = {
  verifyCredentials,
  createAccessToken
};
