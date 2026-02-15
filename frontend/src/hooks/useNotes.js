import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getNotesAPI } from "../features/notes/notesApi";
// here i get updated state from store of query, filter, page
export const useNotes = () => {
  const params = {
    search: useSelector((state) => state.search.query),
    filter: useSelector((state) => state.notes.filter),
    page: useSelector((state) => state.notes.page),
    tag: useSelector((state) => state.notes.activeTag),
    date: useSelector((state) => state.search.selectedDate),
  }
  const token = useSelector((state) => state.auth.token);

  return useQuery({
    queryKey: ["notes", params],
    queryFn: async () => {
      // console.log("Filter applied: ", params);
      const res = await getNotesAPI(params);
      // console.log(res, 'data from backend')
      return res.data; // { notes, pagination }
    },
    enabled: !!token,
    placeholderData: keepPreviousData,
  });
};
