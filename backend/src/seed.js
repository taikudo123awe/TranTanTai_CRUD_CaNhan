const dotenv = require('dotenv');
const { connectDb } = require('./config/db');
const Employee = require('./models/Employee');
const Task = require('./models/Task');

dotenv.config();

const run = async () => {
  await connectDb();

  // Cleanup legacy indexes from old employee schema.
  await Employee.collection.dropIndex('email_1').catch(() => {});

  // Cleanup old-schema records from previous versions.
  await Employee.deleteMany({ uname: { $exists: false } });
  await Task.deleteMany({ task_name: { $exists: false } });
  await Task.deleteMany({ slug: null });

  const employeeSeeds = [
    { uname: 'admin', Employeename: 'Administrator', password: 'admin123', isactive: true },
    { uname: 'staff1', Employeename: 'Nguyen Van A', password: 'staff123', isactive: true },
    { uname: 'staff2', Employeename: 'Tran Thi B', password: 'staff123', isactive: true },
    { uname: 'staff3', Employeename: 'Le Van C', password: 'staff123', isactive: false }
  ];

  for (const item of employeeSeeds) {
    const existing = await Employee.findOne({ uname: item.uname });
    if (!existing) {
      const employee = new Employee(item);
      await employee.save();
    } else {
      existing.Employeename = item.Employeename;
      existing.isactive = item.isactive;
      await existing.save();
    }
  }

  const employees = await Employee.find().sort({ created_at: 1 });
  const byUname = new Map(employees.map((item) => [item.uname, item]));

  const taskSeeds = [
    {
      task_name: 'Build login flow',
      description: 'Implement JWT login and auth middleware',
      status: 1,
      assigned_uname: 'admin'
    },
    {
      task_name: 'Create employee page',
      description: 'Build modal create/edit/detail for employees',
      status: 2,
      assigned_uname: 'staff1'
    },
    {
      task_name: 'Test private/public APIs',
      description: 'Smoke test all endpoints and validations',
      status: 1,
      assigned_uname: 'staff2'
    }
  ];

  for (const item of taskSeeds) {
    const assignee = byUname.get(item.assigned_uname);
    if (!assignee) continue;

    let task = await Task.findOne({ task_name: item.task_name });
    if (!task) {
      task = new Task({
        task_name: item.task_name,
        description: item.description,
        status: item.status,
        assigned_by: assignee._id
      });
    } else {
      task.task_name = item.task_name;
      task.description = item.description;
      task.status = item.status;
      task.assigned_by = assignee._id;
    }

    await task.save();
  }

  console.log(`Seeded employees: ${employees.length}`);
  console.log(`Seeded tasks: ${await Task.countDocuments()}`);
  console.log('Login account: admin / admin123');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
