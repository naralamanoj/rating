import { configureStore } from '@reduxjs/toolkit'
import watchlistReducer from './watchlistSlice'
import favoritesReducer from './favoritesSlice'
import ratingsReducer from './ratingsSlice'
import reviewsReducer from './reviewsSlice'
import uiReducer from './uiSlice'
import authReducer from './authSlice'

export const store = configureStore({
  reducer: {
    watchlist: watchlistReducer,
    favorites: favoritesReducer,
    ratings: ratingsReducer,
    reviews: reviewsReducer,
    ui: uiReducer,
    auth: authReducer,
  },
})

export default store
