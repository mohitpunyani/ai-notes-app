import { createSlice } from "@reduxjs/toolkit";

// filter + page
const initialState = {
  filter: "all",
  activeTag: null,
  page: 1,
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload || "all";
      state.activeTag = null; // Clear active tag when changing main filter
      state.page = 1;
    },
    setActiveTag: (state, action) => {
      state.activeTag = action.payload; // Set active tag
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload || 1;
    },
  },
});

export const { setFilter, setActiveTag, setPage } = notesSlice.actions;
export default notesSlice.reducer;
