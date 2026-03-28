const mongoose = require('mongoose');

const connectDb = async (mongoUri = process.env.MONGO_URI) => {
  if (!mongoUri) {
    throw new Error('Missing MONGO_URI');
  }

  // If you only need to change DB host/database name, edit MONGO_URI in backend/.env.
  // If you switch to another DB engine (MySQL/Postgres), replace this connector
  // and the query logic under src/services.
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
};

module.exports = { connectDb };
