
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiUrl } from "../api";

export const LoginUser = createAsyncThunk(
  "login/LoginUser",
  async (userData, thunkAPI) => {
    try {
      const response = await fetch(
        apiUrl("api/auth/login"),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
const savedAuth = JSON.parse(localStorage.getItem("aiMailAuth") || "null");
const LoginSlice = createSlice({
  name: "login",
  initialState: {
  user: savedAuth?.user || null,
token: savedAuth?.token || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
       localStorage.removeItem("aiMailAuth"); // yaha add karo
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(LoginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LoginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user || action.payload;
        state.token = action.payload.token;
        localStorage.setItem(
           "aiMailAuth",
           JSON.stringify({
                 user: state.user,
      token: state.token,
           })
        )
        
      })
      .addCase(LoginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = LoginSlice.actions;
export default LoginSlice.reducer;
