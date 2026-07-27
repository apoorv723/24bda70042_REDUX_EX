import { configureStore } from '@reduxjs/toolkit'
import postsReducer from './postsSlice'
import platformsReducer from './platformsSlice'

// configureStore creates the Redux store and combines reducers in one place.
export const store = configureStore({
  reducer: {
    posts: postsReducer,
    platforms: platformsReducer,
  },
})

export default store
