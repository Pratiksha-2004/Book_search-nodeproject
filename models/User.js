// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const favoriteSchema = new mongoose.Schema({
//   title: String,
//   authors: [String],
//   description: String,
//   imageLinks: {
//     thumbnail: String
//   }
// }, { _id: false });

// const userSchema = new mongoose.Schema({
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true,
//     match: [/\S+@\S+\.\S+/, 'Please enter a valid email address']
//   },
//   password: {
//     type: String,
//     required: true,
//     minlength: 6
//   },
//   favorites: [favoriteSchema]
// }, { timestamps: true });

// userSchema.pre('save', async function(next) {
//   if (!this.isModified('password')) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// module.exports = mongoose.model('User', userSchema);
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Schema for a saved book
const favoriteSchema = new mongoose.Schema({
  googleId: String,
  title: String,
  authors: [String],
  description: String,
  publishedDate: String,
  categories: [String],
  image: String,
  isbn: String,
  pageCount: Number,
  language: String,
  addedAt: { type: Date, default: Date.now }
}, { _id: false });

// Schema for reading sessions
const readingSessionSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  duration: Number, // in minutes
  bookTitle: String,
  bookId: String,
  notes: String
}, { _id: false });

// Schema for book notes and highlights
const noteSchema = new mongoose.Schema({
  bookId: String,
  bookTitle: String,
  content: String,
  type: { type: String, enum: ['note', 'highlight'], default: 'note' },
  page: Number,
  createdAt: { type: Date, default: Date.now }
}, { _id: false });

// Schema for reading reminders
const reminderSchema = new mongoose.Schema({
  time: String, // HH:MM format
  days: [String], // ['monday', 'tuesday', etc.]
  message: String,
  isActive: { type: Boolean, default: true }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/\S+@\S+\.\S+/, 'Please enter a valid email address']
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  favorites: [favoriteSchema],
  readingSessions: [readingSessionSchema],
  notes: [noteSchema],
  reminders: [reminderSchema],
  preferences: {
    theme: { type: String, enum: ['light', 'dark'], default: 'light' },
    dailyReadingGoal: { type: Number, default: 30 }, // in minutes
    favoriteGenres: [String],
    readingMood: { type: String, enum: ['relaxed', 'focused', 'adventurous', 'romantic', 'mysterious'], default: 'relaxed' },
    notifications: { type: Boolean, default: true }
  },
  resetToken: String,
  resetTokenExpiry: Date
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (err) {
    next(err);
  }
});

// Method to compare entered password with hashed password
userSchema.methods.comparePassword = function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
