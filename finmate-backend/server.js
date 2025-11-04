// require('dotenv').config();
// const app = require('./src/app');
// const connectDB = require('./src/config/database');

// const PORT = process.env.PORT || 5000;

// // Connect to MongoDB
// connectDB();

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
//   console.log(`📱 API URL: http://localhost:${PORT}/api`);
// });

// // Handle unhandled promise rejections
// process.on('unhandledRejection', (err) => {
//   console.error('❌ Unhandled Rejection:', err.message);
//   process.exit(1);
// });


require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// ✅ Register ML route BEFORE starting server (if not in app.js)
// Remove this line from here - it should be in src/app.js
// app.use('/api/ml', require('./src/routes/ml'));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
  console.log(`📱 API URL: http://localhost:${PORT}/api`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err.message);
  process.exit(1);
});
