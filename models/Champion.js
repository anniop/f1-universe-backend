const mongoose = require('mongoose')

const championSchema = new mongoose.Schema({
  year: { type: Number, required: true, unique: true },
  driverName: { type: String, required: true },
  nationality: String,
  team: String,
  wins: Number,
  points: Number,
  poles: Number,
  era: String,
}, { timestamps: true })

module.exports = mongoose.model('Champion', championSchema)
