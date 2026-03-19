const mongoose = require('mongoose')

const circuitSchema = new mongoose.Schema({
  circuitId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  country: String,
  city: String,
  nationality: String,
  lapRecord: String,
  lapRecordHolder: String,
  lapRecordYear: Number,
  numberOfCorners: Number,
  circuitLength: String,
  imageUrl: String,
}, { timestamps: true })

module.exports = mongoose.model('Circuit', circuitSchema)
