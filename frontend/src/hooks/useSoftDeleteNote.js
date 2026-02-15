import { useMutation, useQueryClient } from "@tanstack/react-query";
import { softDeleteNoteAPI } from "../features/notes/notesApi";

export const useSoftDeleteNote = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: softDeleteNoteAPI,
        onSuccess: () => {
            queryClient.invalidateQueries(["notes"]);
            queryClient.invalidateQueries(["trash-notes"]);
        },
    });
};
