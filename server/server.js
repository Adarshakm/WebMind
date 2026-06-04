const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern-starter';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

// Health check endpoint
app.get('/api/health', (req, res) => {
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  
  const dbStateCode = mongoose.connection.readyState;
  const dbStatus = dbStatusMap[dbStateCode] || 'unknown';

  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    server: {
      uptime: process.uptime(),
      status: 'active',
      nodeVersion: process.version
    },
    database: {
      status: dbStatus,
      stateCode: dbStateCode
    }
  });
});

// Default Route
app.get('/', (req, res) => {
  res.send('MERN Starter Server API is running. Check /api/health for status.');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
