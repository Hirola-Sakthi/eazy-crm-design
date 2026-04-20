const mongoose = require('mongoose');

const dbConnection = () => {
  mongoose.connect(process.env.MONGODB_URL);

  const db = mongoose.connection;

  db.on('connected', () => {
    console.log('🟢 MongoDB Connected');
  });

  db.on('error', (err) => {
    console.log('🔴 MongoDB Connection Error:', err);
  });

  db.on('disconnected', () => {
    console.log('🟡 MongoDB Disconnected');
  });

  process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('🔵 MongoDB Connection Closed Due to App Termination');
    process.exit(0);
  });
};

module.exports = dbConnection;
