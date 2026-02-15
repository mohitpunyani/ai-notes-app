import { useMutation, useQueryClient } from "@tanstack/react-query";
import { restoreNoteAPI } from "../features/notes/notesApi";

export const useRestoreNote = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: restoreNoteAPI,
        onSuccess: () => {
            queryClient.invalidateQueries(["notes"]);
            queryClient.invalidateQueries(["trash-notes"]);
        },
    });
};
