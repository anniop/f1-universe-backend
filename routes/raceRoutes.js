const express = require('express')
const router = express.Router()
const jolpica = require('../utils/jolpica')

// GET full 2025 race calendar
router.get('/calendar', async (req, res) => {
  try {
    const data = await jolpica('/2025/races/?limit=100')
    const races = data.MRData.RaceTable.Races
    res.json(races)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET results for a specific round e.g. /api/races/2025/1/results
router.get('/:season/:round/results', async (req, res) => {
  try {
    const { season, round } = req.params
    const data = await jolpica(`/${season}/${round}/results/`)
    const results = data.MRData.RaceTable.Races[0]
    if (!results) return res.status(404).json({ message: 'Race not found' })
    res.json(results)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET last race result
router.get('/results/last', async (req, res) => {
  try {
    const data = await jolpica('/2025/last/results/')
    const results = data.MRData.RaceTable.Races[0]
    res.json(results)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET next race
router.get('/next', async (req, res) => {
  try {
    const data = await jolpica('/2025/races/?limit=100')
    const races = data.MRData.RaceTable.Races
    const now = new Date()
    const next = races.find(r => new Date(r.date) >= now)
    if (!next) return res.status(404).json({ message: 'No upcoming races' })
    res.json(next)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
