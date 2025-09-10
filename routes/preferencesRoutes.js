const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get user preferences
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.preferences);
  } catch (error) {
    console.error('Error fetching preferences:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user preferences
router.put('/', auth, async (req, res) => {
  try {
    const { theme, dailyReadingGoal, favoriteGenres, readingMood, notifications } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (theme) user.preferences.theme = theme;
    if (dailyReadingGoal !== undefined) user.preferences.dailyReadingGoal = dailyReadingGoal;
    if (favoriteGenres) user.preferences.favoriteGenres = favoriteGenres;
    if (readingMood) user.preferences.readingMood = readingMood;
    if (notifications !== undefined) user.preferences.notifications = notifications;

    await user.save();
    res.json({ message: 'Preferences updated successfully', preferences: user.preferences });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add reminder
router.post('/reminders', auth, async (req, res) => {
  try {
    const { time, days, message } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.reminders.push({
      time,
      days,
      message,
      isActive: true
    });

    await user.save();
    res.json({ message: 'Reminder added successfully', reminder: user.reminders[user.reminders.length - 1] });
  } catch (error) {
    console.error('Error adding reminder:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get reminders
router.get('/reminders', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.reminders);
  } catch (error) {
    console.error('Error fetching reminders:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update reminder
router.put('/reminders/:reminderId', auth, async (req, res) => {
  try {
    const { time, days, message, isActive } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const reminder = user.reminders.id(req.params.reminderId);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    reminder.time = time || reminder.time;
    reminder.days = days || reminder.days;
    reminder.message = message || reminder.message;
    if (isActive !== undefined) reminder.isActive = isActive;

    await user.save();
    res.json({ message: 'Reminder updated successfully', reminder });
  } catch (error) {
    console.error('Error updating reminder:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete reminder
router.delete('/reminders/:reminderId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.reminders.id(req.params.reminderId).remove();
    await user.save();
    
    res.json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    console.error('Error deleting reminder:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
