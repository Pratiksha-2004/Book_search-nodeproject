const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

router.post('/save', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  user.favorites.push(req.body.book);
  await user.save();
  res.json({ message: 'Saved to favorites' });
});

router.get('/favorites', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user.favorites);
});

module.exports = router;
