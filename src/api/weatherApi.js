const API_KEY = process.env.REACT_APP_WEATHER_KEY
const BASE = 'https://api.openweathermap.org/data/2.5'

const cache = {}

export async function fetchWithCache(url, force = false) {
  const now = Date.now()
  if (!force && cache[url] && now - cache[url].time < 60000) {
    return cache[url].data
  }

  const res = await fetch(url)
  const data = await res.json()

  cache[url] = { data, time: now }
  return data
}

export function getCurrent(city, unit, force = false) {
  return fetchWithCache(
    `${BASE}/weather?q=${city}&units=${unit}&appid=${API_KEY}`,
    force
  )
}

export function getForecast(city, unit, force = false) {
  return fetchWithCache(
    `${BASE}/forecast?q=${city}&units=${unit}&appid=${API_KEY}`,
    force
  )
}
