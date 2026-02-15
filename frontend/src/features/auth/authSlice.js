import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI, registerAPI, logoutAPI, getMeAPI } from "./authApi";

const tokenFromStorage = localStorage.getItem("token") || null;

/* THUNKS (used to fetch data from the server) */

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, thunkAPI) => {
    try {
      const res = await loginAPI(data);
      // console.log(res.data,"%%%%%%%%%%%%%%");
      return res.data // user data + token , when login is successful 

    } catch (err) {
      // console.log(err?.response?.data?.message);
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  // async return promise 
  // form data is coming to data parameter
  async (data, thunkAPI) => {
    try {
      const res = await registerAPI(data);
      console.log(res);
      return res.data // user data + token , when register is successful
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Register failed"
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    await logoutAPI();
  }
);
export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, thunkAPI) => {
    try {
      const res = await getMeAPI();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch user");
    }
  }
);

/* SLICE */

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false,
    token: tokenFromStorage
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  // extra reducers (used to handle data from the server for successfull ,pending and rejected for login, register, logout) 
  extraReducers: (builder) => {
    builder

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user; // 🎉 updated  glbal state for user data from response from backend, store only user information in our user state
        // this is my user
        // user {
        // data: {
        //   user: {
        //     _id: "698b2c471770055420507520",
        //     name: "John Doe",
        //     email: "[EMAIL_ADDRESS]",
        //     createdAt: "2026-02-10T06:37:27.490Z",
        //     updatedAt: "2026-02-10T06:37:27.490Z",
        //     __v: 0
        //   },
        //   token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5OGIyYzQ3MTc3MDA1NTQyMDUwNzUyMCIsImlhdCI6MTc1NDgyOTY4NywiZXhwIjoxNzU1NDM0NDg3fQ.2178019373016293016293016293016293016293016293016293016293016293"
        // }
        // }
        state.isAuthenticated = true; // 🎉 auth status
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token); // set token which comes from backend
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // invalid credentials errors
      })

      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null; // No auto-login
        state.isAuthenticated = false;
        state.token = null;
        // Do NOT set localStorage token here
      })
      // Register Rejected when user already exists
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGOUT
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false; // 🎉 auth status
        localStorage.removeItem("token");
      })
      // GET ME
      .addCase(fetchMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        localStorage.removeItem("token");
      })

  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
