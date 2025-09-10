
// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const Book = require('../models/Book');
// const User = require('../models/User');
// const axios = require('axios');

// // Search Books from Google Books API
// router.get('/search', async (req, res) => {
//   const query = req.query.q;
//   if (!query) return res.status(400).json({ error: 'Query is required' });

//   try {
//     const googleRes = await axios.get(
//       `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
//     );

//     const books = googleRes.data.items.map((item) => ({
//       title: item.volumeInfo.title,
//       authors: item.volumeInfo.authors || [],
//       description: item.volumeInfo.description || '',
//       publishedDate: item.volumeInfo.publishedDate || '',
//       categories: item.volumeInfo.categories || [],
//       image: item.volumeInfo.imageLinks?.thumbnail || '',
//       isbn: item.volumeInfo.industryIdentifiers?.[0]?.identifier || '',
//     }));

//     res.json(books);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch from Google Books API' });
//   }
// });

// // Save book to user's favorites
// router.post('/save', auth, async (req, res) => {
//   const { title, authors, description, publishedDate, categories, image, isbn } = req.body;

//   try {
//     const user = await User.findById(req.userId);
//     const alreadySaved = user.favorites.some((book) => book.isbn === isbn);

//     if (alreadySaved) {
//       return res.status(409).json({ message: 'Book already in favorites' });
//     }

//     user.favorites.push({ title, authors, description, publishedDate, categories, image, isbn });
//     await user.save();
//     res.json({ message: '✅ Book saved successfully!' });
//   } catch (error) {
//     console.error('Error saving favorite:', error);
//     res.status(500).json({ message: '❌ Failed to save book' });
//   }
// });

// // Get all favorite books for logged-in user
// router.get('/favorites', auth, async (req, res) => {
//   try {
//     const user = await User.findById(req.userId);
//     res.json(user.favorites);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch favorites' });
//   }
// });

// module.exports = router;
// /routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');
const Book = require('../models/Book');
const User = require('../models/User');

// 🔍 Search Books from Google Books API
router.get('/search', async (req, res) => {
  const query = req.query.q;
  if (!query) return res.status(400).json({ error: 'Query is required' });

  try {
    const googleRes = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20`
    );

    if (!googleRes.data.items) {
      return res.json([]);
    }

    const books = googleRes.data.items.map((item) => ({
      googleId: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors || [],
      description: item.volumeInfo.description || '',
      publishedDate: item.volumeInfo.publishedDate || '',
      categories: item.volumeInfo.categories || [],
      image: item.volumeInfo.imageLinks?.thumbnail || item.volumeInfo.imageLinks?.smallThumbnail || '',
      isbn: item.volumeInfo.industryIdentifiers?.[0]?.identifier || '',
      pageCount: item.volumeInfo.pageCount || 0,
      language: item.volumeInfo.language || 'en',
      averageRating: item.volumeInfo.averageRating || 0,
      ratingsCount: item.volumeInfo.ratingsCount || 0
    }));

    res.json(books);
  } catch (err) {
    console.error('Google Books API Error:', err.message);
    res.status(500).json({ error: 'Failed to fetch from Google Books API' });
  }
});

// ❤️ Save Book to User's Favorites
router.post('/save', auth, async (req, res) => {
  const { googleId, title, authors, description, publishedDate, categories, image, isbn, pageCount, language } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const alreadySaved = user.favorites.some((book) => book.googleId === googleId || book.isbn === isbn);

    if (alreadySaved) {
      return res.status(409).json({ message: 'Book already in favorites' });
    }

    user.favorites.push({ 
      googleId, 
      title, 
      authors, 
      description, 
      publishedDate, 
      categories, 
      image, 
      isbn,
      pageCount,
      language,
      addedAt: new Date()
    });
    await user.save();
    res.json({ message: '✅ Book saved successfully!' });
  } catch (error) {
    console.error('Error saving favorite:', error);
    res.status(500).json({ message: '❌ Failed to save book' });
  }
});

// ⭐ Get All Favorite Books of Logged-in User
router.get('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

// 🎭 Get Mood-based Book Recommendations
router.get('/recommendations/:mood', async (req, res) => {
  const { mood } = req.params;
  
  const moodQueries = {
    relaxed: 'meditation mindfulness self-help wellness',
    focused: 'productivity business leadership science',
    adventurous: 'adventure travel thriller action',
    romantic: 'romance love relationships fiction',
    mysterious: 'mystery thriller detective crime'
  };

  const query = moodQueries[mood] || 'bestsellers';

  try {
    const googleRes = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=15&orderBy=relevance`
    );

    if (!googleRes.data.items) {
      return res.json([]);
    }

    const books = googleRes.data.items.map((item) => ({
      googleId: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors || [],
      description: item.volumeInfo.description || '',
      publishedDate: item.volumeInfo.publishedDate || '',
      categories: item.volumeInfo.categories || [],
      image: item.volumeInfo.imageLinks?.thumbnail || item.volumeInfo.imageLinks?.smallThumbnail || '',
      isbn: item.volumeInfo.industryIdentifiers?.[0]?.identifier || '',
      pageCount: item.volumeInfo.pageCount || 0,
      language: item.volumeInfo.language || 'en',
      averageRating: item.volumeInfo.averageRating || 0,
      ratingsCount: item.volumeInfo.ratingsCount || 0
    }));

    res.json(books);
  } catch (err) {
    console.error('Mood recommendations error:', err.message);
    res.status(500).json({ error: 'Failed to fetch mood-based recommendations' });
  }
});

// 📖 Get Book Details by Google ID
router.get('/details/:googleId', async (req, res) => {
  const { googleId } = req.params;

  try {
    const googleRes = await axios.get(
      `https://www.googleapis.com/books/v1/volumes/${googleId}`
    );

    const item = googleRes.data;
    const book = {
      googleId: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors || [],
      description: item.volumeInfo.description || '',
      publishedDate: item.volumeInfo.publishedDate || '',
      categories: item.volumeInfo.categories || [],
      image: item.volumeInfo.imageLinks?.thumbnail || item.volumeInfo.imageLinks?.smallThumbnail || '',
      isbn: item.volumeInfo.industryIdentifiers?.[0]?.identifier || '',
      pageCount: item.volumeInfo.pageCount || 0,
      language: item.volumeInfo.language || 'en',
      averageRating: item.volumeInfo.averageRating || 0,
      ratingsCount: item.volumeInfo.ratingsCount || 0,
      publisher: item.volumeInfo.publisher || '',
      previewLink: item.volumeInfo.previewLink || ''
    };

    res.json(book);
  } catch (err) {
    console.error('Book details error:', err.message);
    res.status(500).json({ error: 'Failed to fetch book details' });
  }
});

// 🗑️ Remove book from favorites
router.delete('/favorites/:googleId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.favorites = user.favorites.filter(book => book.googleId !== req.params.googleId);
    await user.save();
    
    res.json({ message: 'Book removed from favorites successfully' });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ message: 'Failed to remove book from favorites' });
  }
});

module.exports = router;
