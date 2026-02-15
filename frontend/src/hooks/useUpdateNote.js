import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNoteAPI } from "../features/notes/notesApi";

export const useUpdateNote = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => updateNoteAPI(id, data),

        onMutate: async ({ id, data }) => {
            await queryClient.cancelQueries(["notes"]);

            const previousData = queryClient.getQueryData(["notes"]);

            queryClient.setQueryData(["notes"], (oldData) => {
                if (!oldData) return oldData;
                return {
                    ...oldData,
                    notes: oldData.notes.map((note) =>
                        note._id === id ? { ...note, ...data } : note
                    ),
                };
            });

            return { previousData };
        },

        onError: (_err, _newNote, context) => {
            queryClient.setQueryData(["notes"], context.previousData);
        },

        onSuccess: () => {
            queryClient.invalidateQueries(["notes"]);
        },
    });
};
