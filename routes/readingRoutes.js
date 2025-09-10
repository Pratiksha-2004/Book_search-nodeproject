const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Add reading session
router.post('/session', auth, async (req, res) => {
  try {
    const { duration, bookTitle, bookId, notes } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.readingSessions.push({
      duration,
      bookTitle,
      bookId,
      notes,
      date: new Date()
    });

    await user.save();
    res.json({ message: 'Reading session added successfully', session: user.readingSessions[user.readingSessions.length - 1] });
  } catch (error) {
    console.error('Error adding reading session:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get reading sessions
router.get('/sessions', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.readingSessions);
  } catch (error) {
    console.error('Error fetching reading sessions:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get reading statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const sessions = user.readingSessions;
    const today = new Date();
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const todaysSessions = sessions.filter(s => 
      s.date.toDateString() === today.toDateString()
    );
    const weekSessions = sessions.filter(s => s.date >= thisWeek);
    const monthSessions = sessions.filter(s => s.date >= thisMonth);

    const stats = {
      todayMinutes: todaysSessions.reduce((sum, s) => sum + s.duration, 0),
      weekMinutes: weekSessions.reduce((sum, s) => sum + s.duration, 0),
      monthMinutes: monthSessions.reduce((sum, s) => sum + s.duration, 0),
      totalMinutes: sessions.reduce((sum, s) => sum + s.duration, 0),
      sessionsCount: sessions.length,
      dailyGoal: user.preferences.dailyReadingGoal,
      streak: calculateReadingStreak(sessions)
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching reading stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Calculate reading streak
function calculateReadingStreak(sessions) {
  if (sessions.length === 0) return 0;
  
  const today = new Date();
  let streak = 0;
  let currentDate = new Date(today);
  
  while (true) {
    const dayStart = new Date(currentDate);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(currentDate);
    dayEnd.setHours(23, 59, 59, 999);
    
    const hasReadingThisDay = sessions.some(session => 
      session.date >= dayStart && session.date <= dayEnd
    );
    
    if (hasReadingThisDay) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}

module.exports = router;
