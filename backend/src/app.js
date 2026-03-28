const express = require('express');
const cors = require('cors');

const { authMiddleware } = require('./middleware/auth');
const publicEmployees = require('./routes/public/employees');
const publicTasks = require('./routes/public/tasks');
const authRoutes = require('./routes/auth');
const privateEmployees = require('./routes/private/employees');
const privateTasks = require('./routes/private/tasks');

const app = express();

// Global middlewares run first for every request.
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'API running' });
});

// Public and auth routes do not require token.
app.use('/api/public/employees', publicEmployees);
app.use('/api/public/tasks', publicTasks);
app.use('/api/auth', authRoutes);

// Private routes are protected by JWT middleware.
app.use('/api/private/employees', authMiddleware, privateEmployees);
app.use('/api/private/tasks', authMiddleware, privateTasks);

// Final safety net for unexpected exceptions.
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error', error: err.message });
});

module.exports = { app };
