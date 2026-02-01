import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'

export default function CityDetails() {
  const { name } = useParams()
  const city = decodeURIComponent(name)
  const data = useSelector(s => s.weather[city])

  if (!data || !data.forecast || !data.current) return null

  const current = data.current

  const hourly = data.forecast.list.slice(0, 24).map(i => ({
    time: i.dt_txt.split(' ')[1],
    temp: i.main.temp,
    wind: i.wind.speed,
    rain: i.rain?.['3h'] || 0
  }))

  const dailyMap = {}
  data.forecast.list.forEach(i => {
    const day = i.dt_txt.split(' ')[0]
    dailyMap[day] = dailyMap[day] || []
    dailyMap[day].push(i.main.temp)
  })

  const daily = Object.keys(dailyMap).slice(0, 7).map(d => ({
    day: d,
    temp: (
      dailyMap[d].reduce((a, b) => a + b, 0) /
      dailyMap[d].length
    ).toFixed(1)
  }))

  return (
    <div>
      <h2>{city} – Detailed Analytics</h2>

      <h3>Current Conditions</h3>
      <ul>
        <li>Temperature: {current.main.temp}</li>
        <li>Feels Like: {current.main.feels_like}</li>
        <li>Pressure: {current.main.pressure} hPa</li>
        <li>Humidity: {current.main.humidity}%</li>
        <li>Dew Point: {data.forecast.list[0].main.temp_min}</li>
        <li>UV Index: {data.uv ?? 'N/A'}</li>
        <li>
          Wind: {current.wind.speed} m/s,
          Direction: {current.wind.deg}°
        </li>
      </ul>

      <h3>Hourly Temperature</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={hourly}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line dataKey="temp" />
        </LineChart>
      </ResponsiveContainer>

      <h3>5–7 Day Forecast</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={daily}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line dataKey="temp" />
        </LineChart>
      </ResponsiveContainer>

      <h3>Wind Speed (Hourly)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={hourly}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="wind" />
        </BarChart>
      </ResponsiveContainer>

      <h3>Precipitation (Next 24 Hours)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={hourly}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="rain" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
