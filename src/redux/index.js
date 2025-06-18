import { configureStore } from '@reduxjs/toolkit'
import userReducer from './reducers/userSlice'



export const store = configureStore({
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false
  }),
  reducer: {
    user: userReducer,
  },
})