const mongoose = require('mongoose')

const driverSchema = new mongoose.Schema({
  driverId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  nationality: String,
  dateOfBirth: String,
  bio: String,
  imageUrl: String,
  isActive: { type: Boolean, default: true },
  championships: { type: Number, default: 0 },
  careerWins: { type: Number, default: 0 },
  careerPoles: { type: Number, default: 0 },
}, { timestamps: true })

module.exports = mongoose.model('Driver', driverSchema)
