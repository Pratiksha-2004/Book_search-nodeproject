// controllers/googleBookController.js
const axios = require('axios');

const searchGoogleBooks = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: 'Query parameter is required' });

  try {
    const googleRes = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
    );
    const books = googleRes.data.items || [];
    res.json(books);
  } catch (error) {
    console.error('Error fetching from Google Books API:', error.message);
    res.status(500).json({ error: 'Failed to fetch books from Google API' });
  }
};

module.exports = { searchGoogleBooks };
