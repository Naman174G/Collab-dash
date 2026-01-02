import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    // Ye check karega ki browser mein pehle se login session hai ya nahi
    isLoggedIn: localStorage.getItem('isAuth') === 'true' || false,
    user: { name: "Naman Sharma" }
  },
  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
      localStorage.setItem('isAuth', 'true');
    },
    logout: (state) => {
      state.isLoggedIn = false;
      localStorage.removeItem('isAuth');
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;