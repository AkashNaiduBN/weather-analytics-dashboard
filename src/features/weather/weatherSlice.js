import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getCurrent, getForecast } from '../../api/weatherApi'

export const loadWeather = createAsyncThunk(
  'weather/load',
  async ({ city, unit, forceRefresh = false }, { rejectWithValue }) => {
    try {
      const current = await getCurrent(city, unit, forceRefresh)
      if (current.cod !== 200) {
        return rejectWithValue(current.message)
      }

      const forecast = await getForecast(city, unit, forceRefresh)

      return {
        city,
        current,
        forecast,
        fetchedAt: Date.now()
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
          fetchedAt: action.payload.fetchedAt,
          error: null
        }
      })
      .addCase(loadWeather.rejected, (state, action) => {
        delete state[action.meta.arg.city]
      })
  }
})

export default slice.reducer
