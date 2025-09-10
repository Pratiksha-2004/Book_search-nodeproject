const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  genre: { type: String, required: true },
  summary: { type: String },
  publishedYear: { type: Number },
  image: { type: String },
  createdAt: { type: Date, default: Date.now },
  isbn: { type: String, unique: true, sparse: true },
});

module.exports = mongoose.model('Book', bookSchema);