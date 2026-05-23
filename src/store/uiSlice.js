import { createSlice } from '@reduxjs/toolkit'

const LS_THEME_KEY = 'cinevault_theme'

function loadTheme() {
  try {
    return localStorage.getItem(LS_THEME_KEY) ?? 'dark'
  } catch {
    return 'dark'
  }
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: loadTheme(),
    searchOpen: false,
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(LS_THEME_KEY, state.theme)
        document.documentElement.classList.toggle('dark', state.theme === 'dark')
      } catch { /* ignore */ }
    },
    setTheme(state, action) {
      state.theme = action.payload
      try {
        localStorage.setItem(LS_THEME_KEY, action.payload)
        document.documentElement.classList.toggle('dark', action.payload === 'dark')
      } catch { /* ignore */ }
    },
    setSearchOpen(state, action) {
      state.searchOpen = action.payload
    },
  },
})

export const { toggleTheme, setTheme, setSearchOpen } = uiSlice.actions
export default uiSlice.reducer

export const selectTheme      = (state) => state.ui.theme
export const selectSearchOpen = (state) => state.ui.searchOpen
