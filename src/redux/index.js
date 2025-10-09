import {configureStore} from '@reduxjs/toolkit';
import userReducer from './reducers/userSlice';
import settingReducer from './reducers/settingSlice';
import jobCountReducer from './reducers/jobCountSlice';
import companySettingReducre from './reducers/companySettingsSlice';

export const store = configureStore({
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  reducer: {
    user: userReducer,
    settings: settingReducer,
    count: jobCountReducer,
    companySettings: companySettingReducre,
  },
});
