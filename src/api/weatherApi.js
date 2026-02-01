const API_KEY = process.env.REACT_APP_WEATHER_KEY
const BASE = 'https://api.openweathermap.org/data/2.5'

const cache = {}

export async function fetchWithCache(url) {
  const now = Date.now()
  if (cache[url] && now - cache[url].time < 60000) {
    return cache[url].data
  }
  const res = await fetch(url)
  const data = await res.json()
  cache[url] = { data, time: now }
  return data
}

export function getCurrent(city, unit) {
  return fetchWithCache(
    `${BASE}/weather?q=${city}&units=${unit}&appid=${API_KEY}`
  )
}

export function getForecast(city, unit) {
  return fetchWithCache(
    `${BASE}/forecast?q=${city}&units=${unit}&appid=${API_KEY}`
  )
}

export function getUVIndex(lat, lon) {
  return fetchWithCache(
    `${BASE}/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,daily,alerts&appid=${API_KEY}`
  )
}
