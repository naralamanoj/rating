import { createSlice } from '@reduxjs/toolkit'

const LS_KEY = 'cinevault_favorites'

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

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    ids: loadFromStorage(),
  },
  reducers: {
    toggleFavorite(state, action) {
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

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer

// Selectors
export const selectFavoriteIds   = (state) => state.favorites.ids
export const selectIsFavorite    = (id) => (state) => state.favorites.ids.includes(id)
export const selectFavoritesCount = (state) => state.favorites.ids.length
