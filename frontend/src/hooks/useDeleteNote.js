import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNoteAPI } from "../features/notes/notesApi";

export const useDeleteNote = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteNoteAPI,
        onSuccess: () => {
            queryClient.invalidateQueries(["trash-notes"]);
        },
    });
};
