const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Import routes with correct file names
const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const favoritesRoutes = require('./routes/favorites');
const readingRoutes = require('./routes/readingRoutes');
const notesRoutes = require('./routes/notesRoutes');
const preferencesRoutes = require('./routes/preferencesRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/reading', readingRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/preferences', preferencesRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error('❌ DB connection error:', err));
