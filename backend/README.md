# Backend - De 8 (Employees & Tasks)

## Architecture

```text
src/
  app.js
  server.js
  config/
    db.js
  middleware/
    auth.js
  models/
    User.js
    Employee.js
    Task.js
  routes/
    auth.js
    public/
      employees.js
      tasks.js
    private/
      employees.js
      tasks.js
  controllers/
    authController.js
    employeeController.js
    taskController.js
  services/
    authService.js
    employeeService.js
    taskService.js
  seed.js
```

## Run

```bash
cd backend
npm install
npm run seed
npm run dev
```

## Test account

- `uname`: `admin`
- `pass`: `admin123`

## DB config

- Change MongoDB connection in `backend/.env` via `MONGO_URI`.
