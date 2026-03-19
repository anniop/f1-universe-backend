const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const connectDB = require('./config/db')

const driverRoutes = require('./routes/driverRoutes')
const teamRoutes = require('./routes/teamRoutes')
const raceRoutes = require('./routes/raceRoutes')
const championRoutes = require('./routes/championRoutes')
const circuitRoutes = require('./routes/circuitRoutes')

dotenv.config()
connectDB()

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'F1 Universe API is running...' })
})

app.use('/api/drivers', driverRoutes)
app.use('/api/teams', teamRoutes)
app.use('/api/races', raceRoutes)
app.use('/api/champions', championRoutes)
app.use('/api/circuits', circuitRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
