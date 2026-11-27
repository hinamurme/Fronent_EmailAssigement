
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiUrl } from "../api";

export const fetchEmails = createAsyncThunk(
  "email/fetchEmails",
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().login.token;

      const response = await fetch(
        apiUrl("api/gmail/emails"),
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch emails");
      }

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const EmailSlice = createSlice({
  name: "email",
  initialState: {
    emails: [],
    loading: false,
    error: null,
    selectedEmail: null,
  },
  reducers: {
    selectEmail: (state, action) => {
      state.selectedEmail = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmails.fulfilled, (state, action) => {
        state.loading = false;
        state.emails = action.payload.emails || [];
      })
      .addCase(fetchEmails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { selectEmail } = EmailSlice.actions;
export default EmailSlice.reducer;
