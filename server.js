const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const userRoutes = require('./routes/user');
const categoryRoutes = require('./routes/category');
const orderRoutes = require('./routes/order');
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);

// DB Connection
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI && process.env.NODE_ENV === 'production') {
  console.error('CRITICAL: MONGO_URI is not defined in environment variables!');
}

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) return;
    
    await mongoose.connect(MONGO_URI || 'mongodb://localhost:27017/trendyol-clone');
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    if (err.message.includes('IP address is not on your Atlas cluster\'s IP whitelist')) {
      console.error('👉 ACTION REQUIRED: Add 0.0.0.0/0 to your MongoDB Atlas Network Access whitelist.');
    }
  }
};

// Initiate connection
connectDB();

// Build listener for local development only
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

module.exports = app;
