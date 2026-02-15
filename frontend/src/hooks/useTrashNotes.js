import { useQuery } from "@tanstack/react-query";
import { getTrashNotesAPI } from "../features/notes/notesApi";
import { useSelector } from "react-redux";

export const useTrashNotes = () => {
    const token = useSelector((state) => state.auth.token);

    return useQuery({
        queryKey: ["trash-notes"],
        queryFn: async () => {
            const res = await getTrashNotesAPI();
            return res.data; // Expects array of notes
        },
        enabled: !!token,
    });
};
