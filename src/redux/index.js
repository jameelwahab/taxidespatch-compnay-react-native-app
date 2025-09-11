import {configureStore} from '@reduxjs/toolkit';
import userReducer from './reducers/userSlice';
import settingReducer from './reducers/settingSlice';
import jobCountReducer from './reducers/jobCountSlice';

export const store = configureStore({
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  reducer: {
    user: userReducer,
    settings: settingReducer,
    count: jobCountReducer,
  },
});
