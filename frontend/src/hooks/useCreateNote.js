import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNoteAPI } from "../features/notes/notesApi";

export const useCreateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNoteAPI,

    onSuccess: () => {
      console.log("Note created successfully");
      queryClient.invalidateQueries(["notes"]);
    },
  });
};
