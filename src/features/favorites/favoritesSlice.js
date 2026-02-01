import { createSlice } from '@reduxjs/toolkit'

const stored = JSON.parse(localStorage.getItem('favorites') || '[]')

const slice = createSlice({
  name: 'favorites',
  initialState: stored,
  reducers: {
    toggleFavorite(state, action) {
      const city = action.payload
      const index = state.indexOf(city)

      if (index === -1) {
        state.push(city)
      } else {
        state.splice(index, 1)
      }

      localStorage.setItem('favorites', JSON.stringify(state))
    }
  }
})

export const { toggleFavorite } = slice.actions
export default slice.reducer
