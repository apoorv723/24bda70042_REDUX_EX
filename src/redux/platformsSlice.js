import { createSlice } from '@reduxjs/toolkit'

// Manage a simple list of available social platforms.
const initialState = {
  platforms: [
    { id: 'instagram', name: 'Instagram' },
    { id: 'twitter', name: 'Twitter' },
  ],
}

const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    addPlatform: (state, action) => {
      const id = action.payload.id || action.payload.name.toLowerCase()
      state.platforms.push({ id, name: action.payload.name })
    },
    removePlatform: (state, action) => {
      state.platforms = state.platforms.filter((p) => p.id !== action.payload)
    },
  },
})

export const { addPlatform, removePlatform } = platformsSlice.actions

export const selectPlatforms = (state) => state.platforms.platforms

export default platformsSlice.reducer
