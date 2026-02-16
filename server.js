require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routes
const eventRoutes = require('./routes/events');
const thesisRoutes = require('./routes/thesis');
const authRoutes = require('./routes/auth');
const aiRoutes = require('./routes/ai');
const noteRoutes = require('./routes/notes');


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('MongoDB Error:', err));

// API Routes
app.use('/api/events', eventRoutes);
app.use('/api/thesis', thesisRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);      // NEW
app.use('/api/notes', noteRoutes); // NEW

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));