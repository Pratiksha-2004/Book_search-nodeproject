
const express = require('express');
// const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
// const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
// const favoritesRoutes = require('./routes/favorites');
const readingRoutes = require('./routes/readingRoutes');
const notesRoutes = require('./routes/notesRoutes');
const preferencesRoutes = require('./routes/preferencesRoutes');

// app.use('/api/auth', authRoutes);         // Register/Login/Forgot
app.use('/api/books', bookRoutes);        // Book search & recommendations
// app.use('/api/favorites', favoritesRoutes); // Save/View favorites
app.use('/api/reading', readingRoutes);   // Reading sessions & stats
app.use('/api/notes', notesRoutes);       // Notes & highlights
app.use('/api/preferences', preferencesRoutes); // User preferences & reminders

// MongoDB Connection
// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// .then(() => console.log('✅ MongoDB Connected'))
// .catch((err) => console.error('❌ MongoDB Error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
