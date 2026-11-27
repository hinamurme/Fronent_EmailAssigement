
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiUrl } from "../api";

export const sendChatMessage = createAsyncThunk(
  "ai/sendChatMessage",
  async (message, { rejectWithValue }) => {
    try {
      const response = await fetch(
        apiUrl("api/ai/chat"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "AI request failed");
      }

      return data.answer;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const AIChatSlice = createSlice({
  name: "ai",

  initialState: {
    messages: [],
    status: "idle",
    error: null,
  },

  reducers: {
    clearChat(state) {
      state.messages = [];
      state.error = null;
      state.status = "idle";
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state, action) => {
        state.status = "loading";
        state.error = null;

        state.messages.push({
          role: "user",
          text: action.meta.arg,
        });
      })

      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.status = "succeeded";

        state.messages.push({
          role: "assistant",
          text: action.payload,
        });
      })

      .addCase(sendChatMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearChat } = AIChatSlice.actions;
export default AIChatSlice.reducer;
