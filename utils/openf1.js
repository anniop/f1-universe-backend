const axios = require('axios')

const OPENF1_BASE = 'https://api.openf1.org/v1'

const openf1 = async (endpoint) => {
  try {
    const response = await axios.get(`${OPENF1_BASE}${endpoint}`)
    return response.data
  } catch (error) {
    throw new Error(`OpenF1 API error: ${error.message}`)
  }
}

module.exports = openf1
