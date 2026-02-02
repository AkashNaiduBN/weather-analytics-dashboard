import { useDispatch, useSelector } from 'react-redux'
import { loadWeather } from '../features/weather/weatherSlice'
import { toggleUnit } from '../features/settings/settingsSlice'
import { toggleFavorite } from '../features/favorites/favoritesSlice'
import { searchCities } from '../api/geoApi'
import { Link } from 'react-router-dom'
import { useEffect, useState, useMemo } from 'react'



export default function Dashboard() {
  const dispatch = useDispatch()

  const unit = useSelector(s => s.settings.unit)
  const weatherData = useSelector(s => s.weather)
  const favorites = useSelector(s => s.favorites)

  const [cityInput, setCityInput] = useState('')
  const [selectedCity, setSelectedCity] = useState(null)
  const [cities, setCities] = useState([
    'Bangalore, IN',
    'Delhi, IN',
    'Mumbai, IN'
  ])
  const [suggestions, setSuggestions] = useState([])

  const allCities = useMemo(() => {
    return [...new Set([...favorites, ...cities])]
  }, [favorites, cities])

  useEffect(() => {
    allCities.forEach(city => {
      dispatch(loadWeather({ city, unit }))
    })
  }, [allCities, unit, dispatch])

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (cityInput.length < 2) {
        setSuggestions([])
        return
      }
      const results = await searchCities(cityInput)
      setSuggestions(results)
    }, 300)

    return () => clearTimeout(delay)
  }, [cityInput])

  const addCityToDashboard = () => {
    if (!selectedCity) return
    if (allCities.includes(selectedCity)) return

    dispatch(loadWeather({ city: selectedCity, unit }))
    setCities(prev => [...prev, selectedCity])

    setCityInput('')
    setSelectedCity(null)
    setSuggestions([])
  }

  const removeCityFromDashboard = city => {
    setCities(prev => prev.filter(c => c !== city))
  }

  const refreshCity = city => {
    dispatch(loadWeather({ city, unit, force: true}))
  }

  const unitLabel = unit === 'metric' ? '°C' : '°F'

  return (
    <div>
      <h1>Weather Dashboard</h1>

      <div style={{ marginBottom: 20, position: 'relative' }}>
        <input
          type="text"
          placeholder="Search city"
          value={cityInput}
          onChange={e => {
            setCityInput(e.target.value)
            setSelectedCity(null)
          }}
          onKeyDown={e => {
            if (e.key === 'Enter') e.preventDefault()
          }}
        />

        <button
          onClick={addCityToDashboard}
          disabled={!selectedCity}
          style={{ marginLeft: 8 }}
        >
          Add to Dashboard
        </button>

        <button
          onClick={() => dispatch(toggleUnit())}
          style={{ marginLeft: 8 }}
        >
          Switch to {unit === 'metric' ? 'Fahrenheit' : 'Celsius'}
        </button>

        {suggestions.length > 0 && (
          <div style={suggestionBox}>
            {suggestions.map(s => (
              <div
                key={s.name}
                style={suggestionItem}
                onClick={() => {
                  setSelectedCity(s.name)
                  setCityInput(s.name)
                  setSuggestions([])
                }}
              >
                {s.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {allCities.map(city => {
          const cityData = weatherData[city]
          const isFavorite = favorites.includes(city)

          if (!cityData || !cityData.current) return null

          const w = cityData.current

          return (
            <div key={city} style={cardStyle}>
              <div style={cardHeader}>
                <strong>{city}</strong>
                <div>
                  <button
                    style={iconButton}
                    onClick={() => dispatch(toggleFavorite(city))}
                  >
                    {isFavorite ? '★' : '☆'}
                  </button>
                  <button
                    style={iconButton}
                    onClick={() => refreshCity(city)}
                  >
                    ⟳
                  </button>
                  <button
                    style={iconButton}
                    onClick={() => removeCityFromDashboard(city)}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <Link
                to={`/city/${encodeURIComponent(city)}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <img
                  src={`https://openweathermap.org/img/wn/${w.weather[0].icon}@2x.png`}
                  alt={w.weather[0].description}
                />
                <p>{w.weather[0].main}</p>
                <p>Temperature: {w.main.temp} {unitLabel}</p>
                <p>Humidity: {w.main.humidity}%</p>
                <p>Wind: {w.wind.speed}</p>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const cardStyle = {
  border: '1px solid #ddd',
  padding: 16,
  width: 240,
  borderRadius: 6
}

const cardHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}

const iconButton = {
  marginLeft: 4,
  fontSize: 16,
  background: 'none',
  border: 'none',
  cursor: 'pointer'
}

const suggestionBox = {
  position: 'absolute',
  background: '#fff',
  border: '1px solid #ddd',
  width: 220,
  zIndex: 10
}

const suggestionItem = {
  padding: 8,
  cursor: 'pointer'
}
