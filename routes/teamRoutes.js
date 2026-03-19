const express = require('express')
const router = express.Router()
const jolpica = require('../utils/jolpica')

// GET all constructors for current season
router.get('/', async (req, res) => {
  try {
    const data = await jolpica('/2025/constructors/?limit=100')
    const teams = data.MRData.ConstructorTable.Constructors
    res.json(teams)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single constructor by constructorId e.g. /api/teams/ferrari
router.get('/:constructorId', async (req, res) => {
  try {
    const data = await jolpica(`/constructors/${req.params.constructorId}`)
    const team = data.MRData.ConstructorTable.Constructors[0]
    if (!team) return res.status(404).json({ message: 'Team not found' })
    res.json(team)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET constructor standings for current season
router.get('/standings/current', async (req, res) => {
  try {
    const data = await jolpica('/2025/constructorStandings/')
    const standings = data.MRData.StandingsTable.StandingsLists[0].ConstructorStandings
    res.json(standings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
