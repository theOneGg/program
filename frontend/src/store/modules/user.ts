import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { LoginDTO } from 'shared/types/auth';
import { api } from '@/services/api';

interface UserState {
  currentUser: null | any;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  currentUser: null,
  loading: false,
  error: null
};

export const loginUser = createAsyncThunk(
  'user/login',
  async (credentials: LoginDTO) => {
    const response = await api.auth.login(credentials);
    return response;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.currentUser = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'An error occurred';
      });
  }
});

export const { logout } = userSlice.actions;
export default userSlice.reducer; 