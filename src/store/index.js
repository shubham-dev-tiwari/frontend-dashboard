import { configureStore } from '@reduxjs/toolkit'
import categoriesReducer from './categoriesSlice'

const store = configureStore({
  reducer: {
    dashboard: categoriesReducer
  }
})

export default store