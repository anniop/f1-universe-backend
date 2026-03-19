const express = require('express')
const router = express.Router()
const jolpica = require('../utils/jolpica')

router.get('/', async (req, res) => {
  try {
    const data = await jolpica('/2025/circuits/?limit=100')
    const circuits = data.MRData.CircuitTable.Circuits
    res.json(circuits)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.get('/:circuitId', async (req, res) => {
  try {
    const data = await jolpica(`/circuits/${req.params.circuitId}`)
    const circuit = data.MRData.CircuitTable.Circuits[0]
    if (!circuit) return res.status(404).json({ message: 'Circuit not found' })
    res.json(circuit)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
