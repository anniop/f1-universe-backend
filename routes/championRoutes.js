const express = require('express')
const router = express.Router()
const Champion = require('../models/Champion')

// GET all champions sorted newest first
router.get('/', async (req, res) => {
  try {
    const champions = await Champion.find().sort({ year: -1 })
    res.json(champions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET champion by year e.g. /api/champions/2021
router.get('/:year', async (req, res) => {
  try {
    const champion = await Champion.findOne({ year: req.params.year })
    if (!champion) return res.status(404).json({ message: 'Champion not found' })
    res.json(champion)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
