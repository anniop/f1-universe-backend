const axios = require('axios')

const BASE_URL = 'https://api.jolpi.ca/ergast/f1'

// Simple in-memory cache
const cache = new Map()
const CACHE_TTL = 1000 * 60 * 30 // 30 minutes

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const jolpica = async (endpoint, useCache = true) => {
  // Check cache first
  if (useCache && cache.has(endpoint)) {
    const { data, timestamp } = cache.get(endpoint)
    if (Date.now() - timestamp < CACHE_TTL) {
      return data
    }
    cache.delete(endpoint)
  }

  try {
    const response = await axios.get(`${BASE_URL}${endpoint}`)
    // Store in cache
    if (useCache) {
      cache.set(endpoint, { data: response.data, timestamp: Date.now() })
    }
    return response.data
  } catch (error) {
    // If rate limited, wait and retry once
    if (error.response?.status === 429) {
      console.log(`Rate limited on ${endpoint}, waiting 2s...`)
      await sleep(2000)
      const retryResponse = await axios.get(`${BASE_URL}${endpoint}`)
      if (useCache) {
        cache.set(endpoint, { data: retryResponse.data, timestamp: Date.now() })
      }
      return retryResponse.data
    }
    throw new Error(`Jolpica API error: ${error.message}`)
  }
}
module.exports = jolpica;
