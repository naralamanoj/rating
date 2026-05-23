import { createSlice } from '@reduxjs/toolkit'

const initialState = JSON.parse(localStorage.getItem('cv_auth')) || {
    user: {
        id: 'user-1',
        name: 'CineVault User',
        handle: '@cinevault_user',
        avatar: 'CU',
        joined: '2024-01-15T00:00:00Z',
        bio: 'Passionate cinephile. Lover of slow burns, neon noir, and animated masterpieces.',
    },
    isAuthenticated: true, // Start as true for demo, but can be toggled
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            state.user = action.payload
            state.isAuthenticated = true
            localStorage.setItem('cv_auth', JSON.stringify(state))
        },
        logout: (state) => {
            state.user = null
            state.isAuthenticated = false
            localStorage.setItem('cv_auth', JSON.stringify(state))
        },
        updateProfile: (state, action) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload }
                localStorage.setItem('cv_auth', JSON.stringify(state))
            }
        },
    },
})

export const { login, logout, updateProfile } = authSlice.actions
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated

export default authSlice.reducer
