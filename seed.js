require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected for seeding');
    return Book.deleteMany({});
  })
  .then(() => {
    const sampleBooks = [
      {
        title: 'Atomic Habits',
        author: 'James Clear',
        genre: 'Self-help',
        summary: 'A guide to building good habits and breaking bad ones.',
        publishedYear: 2018,
        image: 'https://example.com/atomic-habits.jpg',
        isbn: '9780735211292',
      },
      {
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        genre: 'Fiction',
        summary: 'A philosophical story about a shepherd on a journey.',
        publishedYear: 1988,
        image: 'https://example.com/the-alchemist.jpg',
        isbn: '9780061122415',
      },
      {
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        genre: 'History',
        summary: 'A brief history of humankind.',
        publishedYear: 2011,
        image: 'https://example.com/sapiens.jpg',
        isbn: '9780062316097',
      }
    ];

    return Book.insertMany(sampleBooks);
  })
  .then(() => {
    console.log('✅ Books seeded successfully!');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Error seeding DB:', err);
    process.exit(1);
  });
