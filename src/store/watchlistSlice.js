import { createSlice } from '@reduxjs/toolkit'

const LS_KEY = 'cinevault_watchlist'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveToStorage(ids) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(ids))
  } catch { /* ignore */ }
}

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    ids: loadFromStorage(),
  },
  reducers: {
    addToWatchlist(state, action) {
      if (!state.ids.includes(action.payload)) {
        state.ids.push(action.payload)
        saveToStorage(state.ids)
      }
    },
    removeFromWatchlist(state, action) {
      state.ids = state.ids.filter((id) => id !== action.payload)
      saveToStorage(state.ids)
    },
    toggleWatchlist(state, action) {
      const id = action.payload
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((i) => i !== id)
      } else {
        state.ids.push(id)
      }
      saveToStorage(state.ids)
    },
  },
})

export const { addToWatchlist, removeFromWatchlist, toggleWatchlist } = watchlistSlice.actions
export default watchlistSlice.reducer

// Selectors
export const selectWatchlistIds    = (state) => state.watchlist.ids
export const selectIsInWatchlist   = (id) => (state) => state.watchlist.ids.includes(id)
export const selectWatchlistCount  = (state) => state.watchlist.ids.length
