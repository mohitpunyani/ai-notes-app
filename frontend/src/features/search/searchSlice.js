import { createSlice } from "@reduxjs/toolkit";
// for search functionality server side se data so we use usequery
const initialState = {
  query: "",
  selectedDate: null, // Format: "YYYY-MM-DD" or null
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },
  },
});

export const { setQuery, setSelectedDate } = searchSlice.actions;
export default searchSlice.reducer;
