const Employee = require('../models/Employee');

const isValidUname = (value) => /^[A-Za-z][A-Za-z0-9]{3,7}$/.test(value);

const listPublicEmployees = async () =>
  Employee.find({ isactive: true })
    .select('_id Employeename created_at')
    .sort({ created_at: -1 });

const getPublicEmployeeById = async (id) =>
  Employee.findOne({ _id: id, isactive: true })
    .select('_id Employeename created_at');

const getPrivateEmployeeById = async (id) =>
  Employee.findById(id).select('-password');

const listPrivateEmployees = async () =>
  Employee.find()
    .select('-password')
    .sort({ created_at: -1 });

const createEmployee = async ({ uname, Employeename, password, isactive }) => {
  const normalizedUname = uname.trim();
  if (!isValidUname(normalizedUname)) {
    return {
      ok: false,
      code: 400,
      message: 'uname must start with a letter and contain only letters/numbers (4-8 chars)'
    };
  }

  const exists = await Employee.findOne({ uname: normalizedUname });
  if (exists) {
    return { ok: false, code: 400, message: 'uname already exists' };
  }

  const employee = new Employee({
    uname: normalizedUname,
    Employeename: Employeename.trim(),
    password,
    isactive: isactive !== undefined ? isactive : true
  });

  await employee.save();

  return { ok: true, employee: employee.toJSON() };
};

const updateEmployee = async ({ id, uname, Employeename, password, isactive }) => {
  const employee = await Employee.findById(id);
  if (!employee) {
    return { ok: false, code: 404, message: 'Employee not found' };
  }

  if (uname && uname.trim() !== employee.uname) {
    const normalizedUname = uname.trim();
    if (!isValidUname(normalizedUname)) {
      return {
        ok: false,
        code: 400,
        message: 'uname must start with a letter and contain only letters/numbers (4-8 chars)'
      };
    }

    const exists = await Employee.findOne({ uname: normalizedUname });
    if (exists) {
      return { ok: false, code: 400, message: 'uname already exists' };
    }
    employee.uname = normalizedUname;
  }

  if (Employeename) {
    employee.Employeename = Employeename.trim();
  }

  if (password) {
    employee.password = password;
  }

  if (isactive !== undefined) {
    employee.isactive = isactive;
  }

  await employee.save();
  return { ok: true, employee: employee.toJSON() };
};

const updateEmployeeStatus = async ({ id, isactive }) => {
  const employee = await Employee.findByIdAndUpdate(
    id,
    { isactive },
    { returnDocument: 'after' }
  ).select('-password');

  if (!employee) {
    return { ok: false, code: 404, message: 'Employee not found' };
  }

  return { ok: true, employee };
};

module.exports = {
  listPublicEmployees,
  getPublicEmployeeById,
  getPrivateEmployeeById,
  listPrivateEmployees,
  createEmployee,
  updateEmployee,
  updateEmployeeStatus
};
