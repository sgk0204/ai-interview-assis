import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from '@reduxjs/toolkit';

import candidatesSlice from './slices/candidatesSlice';
import interviewSlice from './slices/interviewSlice';
import uiSlice from './slices/uiSlice';

const persistConfig = {
  key: 'ai-interview-assistant',
  storage,
  whitelist: ['candidates', 'interview'] // Only persist these slices
};

const rootReducer = combineReducers({
  candidates: candidatesSlice,
  interview: interviewSlice,
  ui: uiSlice
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/REGISTER'
        ]
      }
    })
});

export const persistor = persistStore(store);