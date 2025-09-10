const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Add note or highlight
router.post('/', auth, async (req, res) => {
  try {
    const { bookId, bookTitle, content, type, page } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.notes.push({
      bookId,
      bookTitle,
      content,
      type,
      page,
      createdAt: new Date()
    });

    await user.save();
    res.json({ message: 'Note added successfully', note: user.notes[user.notes.length - 1] });
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get notes for a specific book
router.get('/book/:bookId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const bookNotes = user.notes.filter(note => note.bookId === req.params.bookId);
    res.json(bookNotes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all notes
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update note
router.put('/:noteId', auth, async (req, res) => {
  try {
    const { content, type, page } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const note = user.notes.id(req.params.noteId);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.content = content || note.content;
    note.type = type || note.type;
    note.page = page || note.page;

    await user.save();
    res.json({ message: 'Note updated successfully', note });
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete note
router.delete('/:noteId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.notes.id(req.params.noteId).remove();
    await user.save();
    
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
