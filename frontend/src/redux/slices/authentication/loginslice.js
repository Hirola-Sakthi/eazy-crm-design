import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://cms-eazy.onrender.com/api/auth';

// Async thunk for login
export const loginUser = createAsyncThunk(
    'login/loginUser',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Important for cookies
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(data.message || 'Login failed');
            }

            // Store token in localStorage
            if (data.data && data.data.token) {
                localStorage.setItem('token', data.data.token);
                localStorage.setItem('admin', JSON.stringify(data.data.admin));
            }

            return data.data;
        } catch (error) {
            return rejectWithValue(error.message || 'Network error');
        }
    }
);

// Async thunk for logout
export const logoutUser = createAsyncThunk(
    'login/logoutUser',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch(`${API_URL}/logout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
                credentials: 'include',
            });

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(data.message || 'Logout failed');
            }

            // Clear localStorage
            localStorage.removeItem('token');
            localStorage.removeItem('admin');

            return data;
        } catch (error) {
            return rejectWithValue(error.message || 'Network error');
        }
    }
);

// Async thunk for verifying token
export const verifyToken = createAsyncThunk(
    'login/verifyToken',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                return rejectWithValue('No token found');
            }

            const response = await fetch(`${API_URL}/verify`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                credentials: 'include',
            });

            const data = await response.json();

            if (!response.ok) {
                localStorage.removeItem('token');
                localStorage.removeItem('admin');
                return rejectWithValue(data.message || 'Token verification failed');
            }

            return data.data;
        } catch (error) {
            localStorage.removeItem('token');
            localStorage.removeItem('admin');
            return rejectWithValue(error.message || 'Network error');
        }
    }
);

const loginSlice = createSlice({
    name: 'login',
    initialState: {
        isAuthenticated: !!localStorage.getItem('token'),
        user: localStorage.getItem('admin') ? JSON.parse(localStorage.getItem('admin')) : null,
        loading: false,
        error: null,
    },
    reducers: {
        clearError(state) {
            state.error = null;
        },
        resetAuth(state) {
            state.isAuthenticated = false;
            state.user = null;
            state.error = null;
            localStorage.removeItem('token');
            localStorage.removeItem('admin');
        },
    },
    extraReducers: (builder) => {
        builder
            // Login cases
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.admin;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
                state.error = action.payload;
            })
            // Logout cases
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
                state.error = null;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                // Even if logout fails on server, clear client state
                state.isAuthenticated = false;
                state.user = null;
                localStorage.removeItem('token');
                localStorage.removeItem('admin');
            })
            // Verify token cases
            .addCase(verifyToken.pending, (state) => {
                state.loading = true;
            })
            .addCase(verifyToken.fulfilled, (state) => {
                state.loading = false;
                state.isAuthenticated = true;
            })
            .addCase(verifyToken.rejected, (state) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
            });
    },
});

export const { clearError, resetAuth } = loginSlice.actions;
export default loginSlice.reducer;