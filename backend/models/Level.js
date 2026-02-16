const mongoose = require('mongoose');

// Level Schema - tracks game progress for each game type
const levelSchema = new mongoose.Schema({
  gameType: {
    type: String,
    required: true,
    enum: ['addition', 'subtraction', 'sequencing'], 
    unique: true // Each game type can only have one level record
  },
  currentLevel: {
    type: Number,
    default: 1, 
    min: 1,
    max: 3 
  },
  lastAccuracy: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update field before saving
levelSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create and export the Level model
const Level = mongoose.model('Level', levelSchema);

module.exports = Level;
