const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const levelRoutes = require('./routes/levelRoutes');

const app = express();


app.use(cors()); 
app.use(express.json()); 

app.use('/api/level', levelRoutes);

// health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Math Safari Backend is running' });
});

// MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/math-safari';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    
    // srt server
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 API available at http://localhost:${PORT}/api`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });

// Handle server errors
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});
