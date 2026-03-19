const mongoose = require('mongoose')

const teamSchema = new mongoose.Schema({
  teamId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  fullName: String,
  base: String,
  nationality: String,
  founded: Number,
  bio: String,
  imageUrl: String,
  logoUrl: String,
  teamColor: String,
  championships: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

module.exports = mongoose.model('Team', teamSchema)
