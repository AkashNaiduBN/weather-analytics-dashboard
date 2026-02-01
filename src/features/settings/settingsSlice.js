import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'settings',
  initialState: { unit: 'metric' },
  reducers: {
    toggleUnit(state) {
      state.unit = state.unit === 'metric' ? 'imperial' : 'metric'
    }
  }
})

export const { toggleUnit } = slice.actions
export default slice.reducer
