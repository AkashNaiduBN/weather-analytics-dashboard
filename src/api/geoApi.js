const API_KEY = process.env.REACT_APP_WEATHER_KEY
const BASE = 'https://api.openweathermap.org/geo/1.0/direct'

export async function searchCities(query) {
  if (!query) return []

  try {
    const res = await fetch(
      `${BASE}?q=${query}&limit=5&appid=${API_KEY}`
    )

    const data = await res.json()

    if (!Array.isArray(data)) {
      return []
    }

    return data.map(c => ({
      name: `${c.name}, ${c.country}`
    }))
  } catch {
    return []
  }
}
