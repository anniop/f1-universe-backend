const express = require('express')
const queue = require('../utils/requestQueue')
const router = express.Router()
const jolpica = require('../utils/jolpica')
const openf1 = require('../utils/openf1')

const valid2025Teams = [
  'McLaren', 'Ferrari', 'Red Bull Racing', 'Mercedes',
  'Aston Martin', 'Alpine', 'Haas F1 Team', 'Racing Bulls',
  'Williams', 'Sauber', 'Kick Sauber'
]

// Hardcoded fallback map — last_name (uppercase) → Jolpica driverId
const driverIdMap = {
  'NORRIS': 'norris',
  'VERSTAPPEN': 'max_verstappen',
  'HAMILTON': 'hamilton',
  'LECLERC': 'leclerc',
  'PIASTRI': 'piastri',
  'RUSSELL': 'russell',
  'SAINZ': 'sainz',
  'ALONSO': 'alonso',
  'STROLL': 'stroll',
  'GASLY': 'gasly',
  'ALBON': 'albon',
  'TSUNODA': 'tsunoda',
  'HULKENBERG': 'hulkenberg',
  'OCON': 'ocon',
  'BEARMAN': 'bearman',
  'ANTONELLI': 'antonelli',
  'HADJAR': 'hadjar',
  'LAWSON': 'lawson',
  'BORTOLETO': 'bortoleto',
  'COLAPINTO': 'colapinto',
  'DOOHAN': 'doohan',
  'LINDBLAD': 'lindblad',
}

router.get('/', async (req, res) => {
  try {
    const [openF1Data, jolpicaData] = await Promise.all([
      openf1('/drivers?session_key=latest'),
      jolpica('/2025/driverStandings/')
    ])

    const standings = jolpicaData.MRData.StandingsTable.StandingsLists[0].DriverStandings

    const seen = new Set()
    const openF1Drivers = openF1Data.filter(d => {
      if (!d.driver_number) return false
      if (!valid2025Teams.includes(d.team_name)) return false
      if (seen.has(d.driver_number)) return false
      seen.add(d.driver_number)
      return true
    })

    const drivers = openF1Drivers.map(d => {
      // Try multiple matching strategies
      const jolpicaStanding =
        standings.find(s =>
          s.Driver.familyName?.toLowerCase() === d.last_name?.toLowerCase()
        ) ||
        standings.find(s =>
          `${s.Driver.givenName} ${s.Driver.familyName}`.toLowerCase() ===
          `${d.first_name} ${d.last_name}`.toLowerCase()
        ) ||
        standings.find(s =>
          s.Driver.familyName?.toLowerCase().includes(d.last_name?.toLowerCase())
        )

      // Use Jolpica driverId first, then hardcoded map, then acronym fallback
      const driverId =
        jolpicaStanding?.Driver?.driverId ||
        driverIdMap[d.last_name?.toUpperCase()] ||
        d.name_acronym?.toLowerCase() ||
        ''

      return {
        driverId,
        permanentNumber: String(d.driver_number),
        givenName: d.first_name || jolpicaStanding?.Driver?.givenName || '',
        familyName: d.last_name || jolpicaStanding?.Driver?.familyName || '',
        nationality: jolpicaStanding?.Driver?.nationality || '',
        constructorId: jolpicaStanding?.Constructors?.[0]?.constructorId || '',
        constructorName: d.team_name || '',
        headshotUrl: d.headshot_url || '',
        teamColour: d.team_colour || 'e8002d',
        dateOfBirth: jolpicaStanding?.Driver?.dateOfBirth || '',
        standing: jolpicaStanding ? {
          points: jolpicaStanding.points,
          wins: jolpicaStanding.wins,
          position: jolpicaStanding.position,
        } : null
      }
    })

    drivers.sort((a, b) => {
      const posA = parseInt(a.standing?.position || 99)
      const posB = parseInt(b.standing?.position || 99)
      return posA - posB
    })

    res.json(drivers)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET driver standings — must be BEFORE /:driverId
router.get('/standings/current', async (req, res) => {
  try {
    const data = await jolpica('/2025/driverStandings/')
    const standings = data.MRData.StandingsTable.StandingsLists[0].DriverStandings
    res.json(standings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Debug route
router.get('/debug/teams', async (req, res) => {
  try {
    const data = await openf1('/drivers?session_key=latest')
    const seen = new Set()
    const teams = data
      .filter(d => {
        if (seen.has(d.team_name)) return false
        seen.add(d.team_name)
        return true
      })
      .map(d => ({
        team_name: d.team_name,
        team_colour: d.team_colour,
      }))
    res.json(teams)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single driver
router.get('/:driverId', async (req, res) => {
  try {
    const data = await jolpica(`/drivers/${req.params.driverId}`)
    const driver = data.MRData.DriverTable.Drivers[0]
    if (!driver) return res.status(404).json({ message: 'Driver not found' })
    res.json(driver)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET driver career results
router.get('/:driverId/results', async (req, res) => {
  try {
    // Jolpica uses underscore IDs like max_verstappen correctly
    // but needs proper error handling for rate limits
    const data = await jolpica(
      `/drivers/${req.params.driverId}/results/?limit=500`
    )

    if (!data.MRData?.RaceTable?.Races) {
      return res.json([])
    }

    const races = data.MRData.RaceTable.Races.map(r => ({
      season: r.season,
      round: r.round,
      raceName: r.raceName,
      date: r.date,
      position: r.Results?.[0]?.position,
      points: r.Results?.[0]?.points,
      grid: r.Results?.[0]?.grid,
      status: r.Results?.[0]?.status,
      FastestLap: r.Results?.[0]?.FastestLap,
    }))
    res.json(races)
  } catch (error) {
    console.log(`Results error for ${req.params.driverId}:`, error.message)
    res.status(500).json({ message: error.message })
  }
})

// GET driver seasons — with rate limit protection
router.get('/:driverId/seasons', async (req, res) => {
  try {
    const driverId = req.params.driverId

    const resultsData = await jolpica(
      `/drivers/${driverId}/results/?limit=500`
    )

    if (!resultsData.MRData?.RaceTable?.Races?.length) {
      return res.json([])
    }

    const races = resultsData.MRData.RaceTable.Races
    const uniqueSeasons = [...new Set(races.map(r => r.season))].sort()

    const seasons = []

    for (const season of uniqueSeasons) {
      try {
        const data = await queue.add(() =>
          jolpica(`/${season}/drivers/${driverId}/driverStandings/`)
        )
        const list = data.MRData?.StandingsTable?.StandingsLists?.[0]
        if (list) {
          seasons.push({
            season: list.season,
            position: list.DriverStandings?.[0]?.position,
            points: list.DriverStandings?.[0]?.points,
            wins: list.DriverStandings?.[0]?.wins,
          })
        }
      } catch (e) {
        continue
      }
    }

    res.json(seasons)
  } catch (error) {
    console.log(`Seasons error for ${req.params.driverId}:`, error.message)
    res.status(500).json({ message: error.message })
  }
})
module.exports = router
