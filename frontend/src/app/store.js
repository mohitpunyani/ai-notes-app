import { configureStore } from "@reduxjs/toolkit";

// feature reducers (we’ll create them next)
import authReducer from "../features/auth/authSlice";
import notesReducer from "../features/notes/notesSlice";
import searchReducer from "../features/search/searchSlice";
import filterReducer from "../features/notes/notesSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    notes: notesReducer,
    search: searchReducer,
    filter: filterReducer,
  },
  devTools: import.meta.env.DEV, // Redux DevTools only in dev
});
