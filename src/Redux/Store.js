import { configureStore } from "@reduxjs/toolkit";
import LoginReducer from "./LoginSlice";
import EmailReducer from "./EmailSlice";
import AIChatReducer from "./AiSlice";


export const store = configureStore({
  reducer: {
    login: LoginReducer,
    email: EmailReducer,
     ai: AIChatReducer,
  },
});
