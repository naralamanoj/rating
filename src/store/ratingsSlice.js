import { createSlice } from '@reduxjs/toolkit'

const LS_KEY = 'cinevault_ratings'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveToStorage(ratings) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(ratings))
  } catch { /* ignore */ }
}

const ratingsSlice = createSlice({
  name: 'ratings',
  initialState: {
    // { [movieId]: number (1-10) }
    byMovieId: loadFromStorage(),
  },
  reducers: {
    setRating(state, action) {
      const { movieId, rating } = action.payload
      state.byMovieId[movieId] = rating
      saveToStorage(state.byMovieId)
    },
    clearRating(state, action) {
      delete state.byMovieId[action.payload]
      saveToStorage(state.byMovieId)
    },
  },
})

export const { setRating, clearRating } = ratingsSlice.actions
export default ratingsSlice.reducer

// Selectors
export const selectRatingForMovie = (movieId) => (state) =>
  state.ratings.byMovieId[movieId] ?? null

export const selectAllRatings = (state) => state.ratings.byMovieId

export const selectRatingsCount = (state) =>
  Object.keys(state.ratings.byMovieId).length

export const selectAverageRating = (state) => {
  const vals = Object.values(state.ratings.byMovieId)
  if (vals.length === 0) return null
  return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)
}
