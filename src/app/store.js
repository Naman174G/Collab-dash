import { configureStore } from '@reduxjs/toolkit';
import projectReducer from '../features/projectSlice';
import authReducer from '../features/authSlice'; // 1. Isse import karo

export const store = configureStore({
  reducer: {
    projects: projectReducer,
    auth: authReducer, // 2. Isse yahan jodo
  },
});