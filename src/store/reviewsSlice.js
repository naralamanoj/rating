import { createSlice } from '@reduxjs/toolkit'

const LS_KEY = 'cinevault_reviews'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveToStorage(reviews) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(reviews))
  } catch { /* ignore */ }
}

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState: {
    // { [movieId]: Review[] }
    byMovieId: loadFromStorage(),
  },
  reducers: {
    addReview(state, action) {
      const { movieId, review } = action.payload
      if (!state.byMovieId[movieId]) {
        state.byMovieId[movieId] = []
      }
      // Prepend so newest appears first
      state.byMovieId[movieId] = [review, ...state.byMovieId[movieId]]
      saveToStorage(state.byMovieId)
    },
    editReview(state, action) {
      const { movieId, reviewId, body, rating } = action.payload
      const list = state.byMovieId[movieId]
      if (list) {
        const idx = list.findIndex((r) => r.id === reviewId)
        if (idx !== -1) {
          list[idx] = { ...list[idx], body, rating, editedAt: new Date().toISOString() }
        }
      }
      saveToStorage(state.byMovieId)
    },
    deleteReview(state, action) {
      const { movieId, reviewId } = action.payload
      if (state.byMovieId[movieId]) {
        state.byMovieId[movieId] = state.byMovieId[movieId].filter(
          (r) => r.id !== reviewId,
        )
      }
      saveToStorage(state.byMovieId)
    },
  },
})

export const { addReview, editReview, deleteReview } = reviewsSlice.actions
export default reviewsSlice.reducer

// Selectors
export const selectReviewsForMovie = (movieId) => (state) =>
  state.reviews.byMovieId[movieId] ?? []

export const selectAllReviews = (state) => state.reviews.byMovieId

export const selectTotalReviewCount = (state) =>
  Object.values(state.reviews.byMovieId).reduce((sum, arr) => sum + arr.length, 0)
