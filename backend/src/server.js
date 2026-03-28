const dotenv = require('dotenv');

const { connectDb } = require('./config/db');
const { app } = require('./app');

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Boot flow:
  // 1) Read MONGO_URI in backend/.env
  // 2) Connect DB
  // 3) Start HTTP server
  await connectDb();

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
};

startServer().catch((err) => {
  console.error('Failed to connect to MongoDB', err);
  process.exit(1);
});
