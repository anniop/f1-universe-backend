const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Driver = require('../models/Driver')
const Team = require('../models/Team')
const Champion = require('../models/Champion')
const Circuit = require('../models/Circuit')

dotenv.config({ path: '../.env' })

const drivers = [
  { driverId: 'max_verstappen', firstName: 'Max', lastName: 'Verstappen', nationality: 'Dutch', dateOfBirth: '1997-09-30', bio: 'Three-time world champion and the most dominant driver of his generation.', championships: 4, careerWins: 63, careerPoles: 40, isActive: true },
  { driverId: 'lewis_hamilton', firstName: 'Lewis', lastName: 'Hamilton', nationality: 'British', dateOfBirth: '1985-01-07', bio: 'Seven-time world champion and the most successful F1 driver of all time.', championships: 7, careerWins: 103, careerPoles: 104, isActive: true },
  { driverId: 'charles_leclerc', firstName: 'Charles', lastName: 'Leclerc', nationality: 'Monegasque', dateOfBirth: '1997-10-16', bio: 'Ferrari lead driver known for blistering qualifying pace.', championships: 0, careerWins: 8, careerPoles: 24, isActive: true },
  { driverId: 'lando_norris', firstName: 'Lando', lastName: 'Norris', nationality: 'British', dateOfBirth: '1999-11-13', bio: 'McLaren star and fastest rising talent on the current grid.', championships: 0, careerWins: 4, careerPoles: 6, isActive: true },
  { driverId: 'oscar_piastri', firstName: 'Oscar', lastName: 'Piastri', nationality: 'Australian', dateOfBirth: '2001-04-06', bio: 'Reigning F2 champion who burst onto the F1 scene with McLaren.', championships: 0, careerWins: 3, careerPoles: 2, isActive: true },
  { driverId: 'george_russell', firstName: 'George', lastName: 'Russell', nationality: 'British', dateOfBirth: '1998-02-15', bio: 'Mercedes driver and one of the most complete talents of his generation.', championships: 0, careerWins: 3, careerPoles: 8, isActive: true },
  { driverId: 'carlos_sainz', firstName: 'Carlos', lastName: 'Sainz', nationality: 'Spanish', dateOfBirth: '1994-09-01', bio: 'Consistent frontrunner now leading Williams back to competitiveness.', championships: 0, careerWins: 4, careerPoles: 6, isActive: true },
  { driverId: 'fernando_alonso', firstName: 'Fernando', lastName: 'Alonso', nationality: 'Spanish', dateOfBirth: '1981-07-29', bio: 'Two-time world champion widely regarded as one of the greatest of all time.', championships: 2, careerWins: 32, careerPoles: 22, isActive: true },
]

const teams = [
  { teamId: 'red_bull', name: 'Red Bull Racing', fullName: 'Oracle Red Bull Racing', base: 'Milton Keynes, UK', nationality: 'Austrian', founded: 2005, bio: 'The most dominant team of the 2020s, powered by Honda.', teamColor: '#1e41ff', championships: 6, isActive: true },
  { teamId: 'ferrari', name: 'Ferrari', fullName: 'Scuderia Ferrari HP', base: 'Maranello, Italy', nationality: 'Italian', founded: 1950, bio: 'The most iconic team in F1 history. Tifosi worldwide.', teamColor: '#dc0000', championships: 16, isActive: true },
  { teamId: 'mclaren', name: 'McLaren', fullName: 'McLaren Formula 1 Team', base: 'Woking, UK', nationality: 'British', founded: 1966, bio: 'Back at the front with Norris and Piastri leading the charge.', teamColor: '#ff8000', championships: 8, isActive: true },
  { teamId: 'mercedes', name: 'Mercedes', fullName: 'Mercedes-AMG Petronas F1 Team', base: 'Brackley, UK', nationality: 'German', founded: 2010, bio: 'Eight-time consecutive constructors champions from 2014 to 2021.', teamColor: '#00d2be', championships: 8, isActive: true },
  { teamId: 'aston_martin', name: 'Aston Martin', fullName: 'Aston Martin Aramco F1 Team', base: 'Silverstone, UK', nationality: 'British', founded: 2021, bio: 'Backed by Lawrence Stroll with Fernando Alonso leading the team.', teamColor: '#006f62', championships: 0, isActive: true },
  { teamId: 'williams', name: 'Williams', fullName: 'Williams Racing', base: 'Grove, UK', nationality: 'British', founded: 1977, bio: 'Historic team and seven-time constructors champions now rebuilding.', teamColor: '#005aff', championships: 7, isActive: true },
]

const champions = [
  { year: 2024, driverName: 'Max Verstappen', nationality: 'Dutch', team: 'Red Bull Racing', wins: 9, points: 437, poles: 12, era: 'Hybrid Era' },
  { year: 2023, driverName: 'Max Verstappen', nationality: 'Dutch', team: 'Red Bull Racing', wins: 19, points: 575, poles: 12, era: 'Hybrid Era' },
  { year: 2022, driverName: 'Max Verstappen', nationality: 'Dutch', team: 'Red Bull Racing', wins: 15, points: 454, poles: 9, era: 'Hybrid Era' },
  { year: 2021, driverName: 'Max Verstappen', nationality: 'Dutch', team: 'Red Bull Racing', wins: 10, points: 395, poles: 10, era: 'Hybrid Era' },
  { year: 2020, driverName: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', wins: 11, points: 347, poles: 10, era: 'Hybrid Era' },
  { year: 2019, driverName: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', wins: 11, points: 413, poles: 5, era: 'Hybrid Era' },
  { year: 2018, driverName: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', wins: 11, points: 408, poles: 11, era: 'Hybrid Era' },
  { year: 2017, driverName: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', wins: 9, points: 363, poles: 11, era: 'Hybrid Era' },
  { year: 2016, driverName: 'Nico Rosberg', nationality: 'German', team: 'Mercedes', wins: 9, points: 385, poles: 8, era: 'Hybrid Era' },
  { year: 2015, driverName: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', wins: 10, points: 381, poles: 11, era: 'Hybrid Era' },
  { year: 2014, driverName: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', wins: 11, points: 384, poles: 7, era: 'Hybrid Era' },
  { year: 2013, driverName: 'Sebastian Vettel', nationality: 'German', team: 'Red Bull Racing', wins: 13, points: 397, poles: 11, era: 'V8 Era' },
  { year: 2012, driverName: 'Sebastian Vettel', nationality: 'German', team: 'Red Bull Racing', wins: 5, points: 281, poles: 15, era: 'V8 Era' },
  { year: 2011, driverName: 'Sebastian Vettel', nationality: 'German', team: 'Red Bull Racing', wins: 11, points: 392, poles: 15, era: 'V8 Era' },
  { year: 2010, driverName: 'Sebastian Vettel', nationality: 'German', team: 'Red Bull Racing', wins: 5, points: 256, poles: 10, era: 'V8 Era' },
  { year: 2009, driverName: 'Jenson Button', nationality: 'British', team: 'Brawn GP', wins: 6, points: 95, poles: 6, era: 'V8 Era' },
  { year: 2008, driverName: 'Lewis Hamilton', nationality: 'British', team: 'McLaren', wins: 5, points: 98, poles: 7, era: 'V8 Era' },
  { year: 2007, driverName: 'Kimi Räikkönen', nationality: 'Finnish', team: 'Ferrari', wins: 6, points: 110, poles: 4, era: 'V8 Era' },
  { year: 2006, driverName: 'Fernando Alonso', nationality: 'Spanish', team: 'Renault', wins: 7, points: 134, poles: 6, era: 'V8 Era' },
  { year: 2005, driverName: 'Fernando Alonso', nationality: 'Spanish', team: 'Renault', wins: 7, points: 133, poles: 16, era: 'V8 Era' },
  { year: 2004, driverName: 'Michael Schumacher', nationality: 'German', team: 'Ferrari', wins: 13, points: 148, poles: 8, era: 'V10 Era' },
  { year: 2003, driverName: 'Michael Schumacher', nationality: 'German', team: 'Ferrari', wins: 6, points: 93, poles: 5, era: 'V10 Era' },
  { year: 2002, driverName: 'Michael Schumacher', nationality: 'German', team: 'Ferrari', wins: 11, points: 144, poles: 7, era: 'V10 Era' },
  { year: 2001, driverName: 'Michael Schumacher', nationality: 'German', team: 'Ferrari', wins: 9, points: 123, poles: 11, era: 'V10 Era' },
  { year: 2000, driverName: 'Michael Schumacher', nationality: 'German', team: 'Ferrari', wins: 9, points: 108, poles: 9, era: 'V10 Era' },
  { year: 1999, driverName: 'Mika Häkkinen', nationality: 'Finnish', team: 'McLaren', wins: 5, points: 76, poles: 11, era: 'V10 Era' },
  { year: 1998, driverName: 'Mika Häkkinen', nationality: 'Finnish', team: 'McLaren', wins: 8, points: 100, poles: 9, era: 'V10 Era' },
  { year: 1997, driverName: 'Jacques Villeneuve', nationality: 'Canadian', team: 'Williams', wins: 7, points: 81, poles: 8, era: 'V10 Era' },
  { year: 1996, driverName: 'Damon Hill', nationality: 'British', team: 'Williams', wins: 8, points: 97, poles: 9, era: 'V10 Era' },
  { year: 1995, driverName: 'Michael Schumacher', nationality: 'German', team: 'Benetton', wins: 9, points: 102, poles: 8, era: 'V8 Era' },
  { year: 1994, driverName: 'Michael Schumacher', nationality: 'German', team: 'Benetton', wins: 8, points: 92, poles: 8, era: 'V8 Era' },
  { year: 1993, driverName: 'Alain Prost', nationality: 'French', team: 'Williams', wins: 7, points: 99, poles: 13, era: 'Classic' },
  { year: 1992, driverName: 'Nigel Mansell', nationality: 'British', team: 'Williams', wins: 9, points: 108, poles: 14, era: 'Classic' },
  { year: 1991, driverName: 'Ayrton Senna', nationality: 'Brazilian', team: 'McLaren', wins: 7, points: 96, poles: 8, era: 'Classic' },
  { year: 1990, driverName: 'Ayrton Senna', nationality: 'Brazilian', team: 'McLaren', wins: 6, points: 78, poles: 10, era: 'Classic' },
  { year: 1989, driverName: 'Alain Prost', nationality: 'French', team: 'McLaren', wins: 4, points: 76, poles: 2, era: 'Classic' },
  { year: 1988, driverName: 'Ayrton Senna', nationality: 'Brazilian', team: 'McLaren', wins: 8, points: 90, poles: 13, era: 'Turbo Era' },
  { year: 1987, driverName: 'Nelson Piquet', nationality: 'Brazilian', team: 'Williams', wins: 3, points: 73, poles: 4, era: 'Turbo Era' },
  { year: 1986, driverName: 'Alain Prost', nationality: 'French', team: 'McLaren', wins: 4, points: 72, poles: 1, era: 'Turbo Era' },
  { year: 1985, driverName: 'Alain Prost', nationality: 'French', team: 'McLaren', wins: 5, points: 73, poles: 2, era: 'Turbo Era' },
  { year: 1984, driverName: 'Niki Lauda', nationality: 'Austrian', team: 'McLaren', wins: 5, points: 72, poles: 0, era: 'Turbo Era' },
  { year: 1983, driverName: 'Nelson Piquet', nationality: 'Brazilian', team: 'Brabham', wins: 3, points: 59, poles: 1, era: 'Turbo Era' },
  { year: 1982, driverName: 'Keke Rosberg', nationality: 'Finnish', team: 'Williams', wins: 1, points: 44, poles: 1, era: 'Classic' },
  { year: 1981, driverName: 'Nelson Piquet', nationality: 'Brazilian', team: 'Brabham', wins: 3, points: 50, poles: 4, era: 'Classic' },
  { year: 1980, driverName: 'Alan Jones', nationality: 'Australian', team: 'Williams', wins: 5, points: 67, poles: 3, era: 'Classic' },
  { year: 1979, driverName: 'Jody Scheckter', nationality: 'South African', team: 'Ferrari', wins: 3, points: 51, poles: 1, era: 'Classic' },
  { year: 1978, driverName: 'Mario Andretti', nationality: 'American', team: 'Lotus', wins: 6, points: 64, poles: 8, era: 'Classic' },
  { year: 1977, driverName: 'Niki Lauda', nationality: 'Austrian', team: 'Ferrari', wins: 3, points: 72, poles: 2, era: 'Classic' },
  { year: 1976, driverName: 'James Hunt', nationality: 'British', team: 'McLaren', wins: 6, points: 69, poles: 8, era: 'Classic' },
  { year: 1975, driverName: 'Niki Lauda', nationality: 'Austrian', team: 'Ferrari', wins: 5, points: 64, poles: 9, era: 'Classic' },
  { year: 1974, driverName: 'Emerson Fittipaldi', nationality: 'Brazilian', team: 'McLaren', wins: 3, points: 55, poles: 2, era: 'Classic' },
  { year: 1973, driverName: 'Jackie Stewart', nationality: 'British', team: 'Tyrrell', wins: 5, points: 71, poles: 3, era: 'Classic' },
  { year: 1972, driverName: 'Emerson Fittipaldi', nationality: 'Brazilian', team: 'Lotus', wins: 5, points: 61, poles: 3, era: 'Classic' },
  { year: 1971, driverName: 'Jackie Stewart', nationality: 'British', team: 'Tyrrell', wins: 6, points: 62, poles: 6, era: 'Classic' },
  { year: 1970, driverName: 'Jochen Rindt', nationality: 'Austrian', team: 'Lotus', wins: 5, points: 45, poles: 3, era: 'Classic' },
  { year: 1969, driverName: 'Jackie Stewart', nationality: 'British', team: 'Matra', wins: 6, points: 63, poles: 2, era: 'Classic' },
  { year: 1968, driverName: 'Graham Hill', nationality: 'British', team: 'Lotus', wins: 3, points: 48, poles: 2, era: 'Classic' },
  { year: 1967, driverName: 'Denny Hulme', nationality: 'New Zealander', team: 'Brabham', wins: 2, points: 51, poles: 0, era: 'Classic' },
  { year: 1966, driverName: 'Jack Brabham', nationality: 'Australian', team: 'Brabham', wins: 4, points: 42, poles: 3, era: 'Classic' },
  { year: 1965, driverName: 'Jim Clark', nationality: 'British', team: 'Lotus', wins: 6, points: 54, poles: 6, era: 'Classic' },
  { year: 1964, driverName: 'John Surtees', nationality: 'British', team: 'Ferrari', wins: 2, points: 40, poles: 2, era: 'Classic' },
  { year: 1963, driverName: 'Jim Clark', nationality: 'British', team: 'Lotus', wins: 7, points: 73, poles: 7, era: 'Classic' },
  { year: 1962, driverName: 'Graham Hill', nationality: 'British', team: 'BRM', wins: 4, points: 42, poles: 1, era: 'Classic' },
  { year: 1961, driverName: 'Phil Hill', nationality: 'American', team: 'Ferrari', wins: 2, points: 34, poles: 5, era: 'Classic' },
  { year: 1960, driverName: 'Jack Brabham', nationality: 'Australian', team: 'Cooper', wins: 5, points: 43, poles: 3, era: 'Classic' },
  { year: 1959, driverName: 'Jack Brabham', nationality: 'Australian', team: 'Cooper', wins: 2, points: 31, poles: 1, era: 'Classic' },
  { year: 1958, driverName: 'Mike Hawthorn', nationality: 'British', team: 'Ferrari', wins: 1, points: 42, poles: 4, era: 'Classic' },
  { year: 1957, driverName: 'Juan Manuel Fangio', nationality: 'Argentine', team: 'Maserati', wins: 4, points: 40, poles: 4, era: 'Origins' },
  { year: 1956, driverName: 'Juan Manuel Fangio', nationality: 'Argentine', team: 'Ferrari', wins: 3, points: 30, poles: 5, era: 'Origins' },
  { year: 1955, driverName: 'Juan Manuel Fangio', nationality: 'Argentine', team: 'Mercedes', wins: 4, points: 40, poles: 3, era: 'Origins' },
  { year: 1954, driverName: 'Juan Manuel Fangio', nationality: 'Argentine', team: 'Mercedes', wins: 6, points: 42, poles: 5, era: 'Origins' },
  { year: 1953, driverName: 'Alberto Ascari', nationality: 'Italian', team: 'Ferrari', wins: 5, points: 34, poles: 6, era: 'Origins' },
  { year: 1952, driverName: 'Alberto Ascari', nationality: 'Italian', team: 'Ferrari', wins: 6, points: 36, poles: 5, era: 'Origins' },
  { year: 1951, driverName: 'Juan Manuel Fangio', nationality: 'Argentine', team: 'Alfa Romeo', wins: 3, points: 31, poles: 4, era: 'Origins' },
  { year: 1950, driverName: 'Emilio Giuseppe Farina', nationality: 'Italian', team: 'Alfa Romeo', wins: 3, points: 30, poles: 2, era: 'Origins' },
]

const circuits = [
  { circuitId: 'albert_park', name: 'Albert Park Circuit', country: 'Australia', city: 'Melbourne', lapRecord: '1:20.235', lapRecordHolder: 'Charles Leclerc', lapRecordYear: 2022, numberOfCorners: 16, circuitLength: '5.278 km' },
  { circuitId: 'bahrain', name: 'Bahrain International Circuit', country: 'Bahrain', city: 'Sakhir', lapRecord: '1:31.447', lapRecordHolder: 'Pedro de la Rosa', lapRecordYear: 2005, numberOfCorners: 15, circuitLength: '5.412 km' },
  { circuitId: 'jeddah', name: 'Jeddah Corniche Circuit', country: 'Saudi Arabia', city: 'Jeddah', lapRecord: '1:30.734', lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2021, numberOfCorners: 27, circuitLength: '6.174 km' },
  { circuitId: 'suzuka', name: 'Suzuka Circuit', country: 'Japan', city: 'Suzuka', lapRecord: '1:30.983', lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2019, numberOfCorners: 18, circuitLength: '5.807 km' },
  { circuitId: 'shanghai', name: 'Shanghai International Circuit', country: 'China', city: 'Shanghai', lapRecord: '1:32.238', lapRecordHolder: 'Michael Schumacher', lapRecordYear: 2004, numberOfCorners: 16, circuitLength: '5.451 km' },
  { circuitId: 'miami', name: 'Miami International Autodrome', country: 'USA', city: 'Miami', lapRecord: '1:29.708', lapRecordHolder: 'Max Verstappen', lapRecordYear: 2023, numberOfCorners: 19, circuitLength: '5.412 km' },
  { circuitId: 'imola', name: 'Autodromo Enzo e Dino Ferrari', country: 'Italy', city: 'Imola', lapRecord: '1:15.484', lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2020, numberOfCorners: 19, circuitLength: '4.909 km' },
  { circuitId: 'monaco', name: 'Circuit de Monaco', country: 'Monaco', city: 'Monte Carlo', lapRecord: '1:12.909', lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2021, numberOfCorners: 19, circuitLength: '3.337 km' },
  { circuitId: 'silverstone', name: 'Silverstone Circuit', country: 'UK', city: 'Silverstone', lapRecord: '1:27.097', lapRecordHolder: 'Max Verstappen', lapRecordYear: 2020, numberOfCorners: 18, circuitLength: '5.891 km' },
  { circuitId: 'monza', name: 'Autodromo Nazionale Monza', country: 'Italy', city: 'Monza', lapRecord: '1:21.046', lapRecordHolder: 'Rubens Barrichello', lapRecordYear: 2004, numberOfCorners: 11, circuitLength: '5.793 km' },
  { circuitId: 'spa', name: 'Circuit de Spa-Francorchamps', country: 'Belgium', city: 'Spa', lapRecord: '1:46.286', lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2018, numberOfCorners: 19, circuitLength: '7.004 km' },
  { circuitId: 'interlagos', name: 'Autodromo Jose Carlos Pace', country: 'Brazil', city: 'Sao Paulo', lapRecord: '1:10.540', lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2018, numberOfCorners: 15, circuitLength: '4.309 km' },
]

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected for seeding...')

    await Driver.deleteMany()
    await Team.deleteMany()
    await Champion.deleteMany()
    await Circuit.deleteMany()

    await Driver.insertMany(drivers)
    await Team.insertMany(teams)
    await Champion.insertMany(champions)
    await Circuit.insertMany(circuits)

    console.log('All data seeded successfully!')
    process.exit()
  } catch (error) {
    console.log('Seed error:', error.message)
    process.exit(1)
  }
}

seedDB()
