import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getCurrent, getForecast, getUVIndex } from '../../api/weatherApi'

export const loadWeather = createAsyncThunk(
  'weather/load',
  async ({ city, unit }, { rejectWithValue }) => {
    try {
      const current = await getCurrent(city, unit)
      if (current.cod !== 200) {
        return rejectWithValue(current.message)
      }

      const forecast = await getForecast(city, unit)

      const uvData = await getUVIndex(
        current.coord.lat,
        current.coord.lon
      )

      return {
        city,
        current,
        forecast,
        uv: uvData.current?.uvi ?? null
      }
    } catch {
      return rejectWithValue('Failed to fetch weather')
    }
  }
)

const slice = createSlice({
  name: 'weather',
  initialState: {},
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadWeather.fulfilled, (state, action) => {
        state[action.payload.city] = {
          current: action.payload.current,
          forecast: action.payload.forecast,
          uv: action.payload.uv,
          error: null
        }
      })
      .addCase(loadWeather.rejected, (state, action) => {
        delete state[action.meta.arg.city]
      })
  }
})

export default slice.reducer
