const express = require('express');
const router = express.Router();
const Level = require('../models/Level');

// GET /api/level/:gameType
// Returns current level for the given game
// If game does not exist, create it with default level 1
router.get('/:gameType', async (req, res) => {
  try {
    const { gameType } = req.params;

    // Validate game type
    const validGameTypes = ['addition', 'subtraction', 'sequencing'];
    if (!validGameTypes.includes(gameType)) {
      return res.status(400).json({ 
        error: 'Invalid game type. Must be: addition, subtraction, or sequencing' 
      });
    }

    // Find or create the level for this game type
    let level = await Level.findOne({ gameType });

    // If game doesn't exist, create it with default level 1
    if (!level) {
      level = new Level({
        gameType,
        currentLevel: 1,
        lastAccuracy: 0
      });
      await level.save();
    }

    // Return the level data
    res.json({
      gameType: level.gameType,
      currentLevel: level.currentLevel,
      lastAccuracy: level.lastAccuracy,
      updatedAt: level.updatedAt
    });
  } catch (error) {
    console.error('Error fetching level:', error);
    res.status(500).json({ error: 'Server error while fetching level' });
  }
});

// POST /api/level/update
// Updates level based on accuracy
// If accuracy >= 80, increase level by 1 (maximum 3)
// Otherwise keep same level
router.post('/update', async (req, res) => {
  try {
    const { gameType, accuracy } = req.body;

    // Validate input
    if (!gameType || accuracy === undefined) {
      return res.status(400).json({ 
        error: 'gameType and accuracy are required' 
      });
    }

    const validGameTypes = ['addition', 'subtraction', 'sequencing'];
    if (!validGameTypes.includes(gameType)) {
      return res.status(400).json({ 
        error: 'Invalid game type. Must be: addition, subtraction, or sequencing' 
      });
    }

    if (typeof accuracy !== 'number' || accuracy < 0 || accuracy > 100) {
      return res.status(400).json({ 
        error: 'Accuracy must be a number between 0 and 100' 
      });
    }

    // Find the level for this game type
    let level = await Level.findOne({ gameType });

    // If game doesn't exist, create it first
    if (!level) {
      let initialLevel = 1;
      if (accuracy >= 80 && initialLevel < 3) {
        initialLevel = 2;
      }
      level = new Level({
        gameType,
        currentLevel: initialLevel,
        lastAccuracy: accuracy
      });
    } else {
      // Update lastAccuracy
      level.lastAccuracy = accuracy;

      // If accuracy >= 80 AND currentLevel < 3, increase level
      if (accuracy >= 80 && level.currentLevel < 3) {
        level.currentLevel += 1;
      }
      // Otherwise, keep the same level 
    }

    // Save the updated level
    await level.save();

    // Return the updated level data
    res.json({
      gameType: level.gameType,
      currentLevel: level.currentLevel,
      lastAccuracy: level.lastAccuracy,
      updatedAt: level.updatedAt
    });
  } catch (error) {
    console.error('Error updating level:', error);
    res.status(500).json({ error: 'Server error while updating level' });
  }
});

module.exports = router;
