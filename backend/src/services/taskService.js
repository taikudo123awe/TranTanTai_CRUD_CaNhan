const Employee = require('../models/Employee');
const Task = require('../models/Task');

const taskPopulate = [
  { path: 'assigned_by', select: 'uname Employeename isactive' }
];

const ACTIVE_TASK_STATUSES = [1, 2];

const listPublicTasks = async () =>
  Task.find({ status: { $in: ACTIVE_TASK_STATUSES } })
    .select('_id task_name slug status assigned_by created_at')
    .populate(taskPopulate)
    .sort({ created_at: -1 });

const getPublicTaskById = async (id) =>
  Task.findOne({ _id: id, status: { $in: ACTIVE_TASK_STATUSES } })
    .select('_id task_name slug description status assigned_by created_at')
    .populate(taskPopulate);

const getPrivateTaskById = async (id) =>
  Task.findById(id).populate(taskPopulate);

const listPrivateTasks = async () =>
  Task.find()
    .select('_id task_name slug status assigned_by created_at')
    .populate(taskPopulate)
    .sort({ created_at: -1 });

const validateAssignedBy = async (assignedBy) => {
  const employee = await Employee.findById(assignedBy);
  if (!employee) {
    return { ok: false, code: 400, message: 'assigned_by is invalid' };
  }

  return { ok: true, employeeId: employee._id };
};

const normalizeTaskStatus = (status) => {
  const value = Number(status);
  if (![0, 1, 2].includes(value)) {
    return null;
  }
  return value;
};

const createTask = async ({ task_name, description, status, assigned_by }) => {
  const checkAssignee = await validateAssignedBy(assigned_by);
  if (!checkAssignee.ok) {
    return checkAssignee;
  }

  const normalizedStatus = status === undefined ? 1 : normalizeTaskStatus(status);
  if (normalizedStatus === null) {
    return { ok: false, code: 400, message: 'status must be 0, 1 or 2' };
  }

  const task = new Task({
    task_name: task_name.trim(),
    description: description?.trim() || '',
    status: normalizedStatus,
    assigned_by: checkAssignee.employeeId
  });

  await task.save();
  await task.populate(taskPopulate);

  return { ok: true, task };
};

const updateTask = async ({ id, task_name, description, status }) => {
  const task = await Task.findById(id);
  if (!task || task.status === 0) {
    return { ok: false, code: 404, message: 'Task not found' };
  }

  if (task_name) {
    task.task_name = task_name.trim();
  }

  if (description !== undefined) {
    task.description = description?.trim() || '';
  }

  if (status !== undefined) {
    const normalizedStatus = normalizeTaskStatus(status);
    if (normalizedStatus === null) {
      return { ok: false, code: 400, message: 'status must be 0, 1 or 2' };
    }
    task.status = normalizedStatus;
  }

  await task.save();
  await task.populate(taskPopulate);

  return { ok: true, task };
};

const updateTaskStatus = async ({ id, status }) => {
  const normalizedStatus = normalizeTaskStatus(status);
  if (normalizedStatus === null || normalizedStatus === 0) {
    return { ok: false, code: 400, message: 'status must be 1 or 2' };
  }

  const task = await Task.findOneAndUpdate(
    { _id: id, status: { $in: ACTIVE_TASK_STATUSES } },
    { status: normalizedStatus },
    { returnDocument: 'after' }
  ).populate(taskPopulate);

  if (!task) {
    return { ok: false, code: 404, message: 'Task not found' };
  }

  return { ok: true, task };
};

const softDeleteTask = async ({ id }) => {
  const task = await Task.findOneAndUpdate(
    { _id: id, status: { $in: ACTIVE_TASK_STATUSES } },
    { status: 0 },
    { returnDocument: 'after' }
  ).populate(taskPopulate);

  if (!task) {
    return { ok: false, code: 404, message: 'Task not found' };
  }

  return { ok: true, task };
};

const restoreTask = async ({ id }) => {
  const task = await Task.findOneAndUpdate(
    { _id: id, status: 0 },
    { status: 1 },
    { returnDocument: 'after' }
  ).populate(taskPopulate);

  if (!task) {
    return { ok: false, code: 404, message: 'Task not found' };
  }

  return { ok: true, task };
};

module.exports = {
  listPublicTasks,
  getPublicTaskById,
  getPrivateTaskById,
  listPrivateTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  softDeleteTask,
  restoreTask
};
