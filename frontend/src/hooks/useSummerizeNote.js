import { useMutation } from "@tanstack/react-query";
import { summarizeNoteAPI } from "../features/ai/aiApi";

export const useSummerizeNote = () => {
    return useMutation({
        mutationFn: summarizeNoteAPI,
        onSuccess: (data) => {
            // console.log("Summary generated successfully:", data.data.summary);
            return data.data.summary;
        },
        onError: (error) => {
            // console.error("Failed to generate summary:", error);
            return error;
        },
    });
};
