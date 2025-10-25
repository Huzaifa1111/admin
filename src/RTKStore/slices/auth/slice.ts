import { createSlice } from '@reduxjs/toolkit';
import {
  TAuthSlice,
  loginSuccess,
} from './extra-reducers';
import { authAPI } from '@/services/auth';
import { setTokens, logout } from './reducers';

const initialState: TAuthSlice = {
  accessToken: null,
  refreshToken: null,
  user: {}
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthTokens: setTokens,
    logout,
  },
  extraReducers: (builder) => {
    builder
      //Login Matchers
      .addMatcher(authAPI?.endpoints?.login?.matchFulfilled, loginSuccess)
  },
});

export const { setAuthTokens } = authSlice?.actions;
export default authSlice?.reducer;
