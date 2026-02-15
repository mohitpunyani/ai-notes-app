import { useMutation } from "@tanstack/react-query";
import { generateTitleAPI, generateTagsAPI, rewriteNoteAPI, summarizeNoteAPI, chatAssistantAPI } from "../features/ai/aiApi";

export const useGenerateTitle = () => {
    return useMutation({
        mutationFn: generateTitleAPI,
        onSuccess: (data) => {
            // console.log("AI Title Generated:", data.data.title)
            return data.data.title;
        },
        onError: (err) => {
            // console.error("Title Generation Failed:", err)
            return err;
        },
    });
};

export const useGenerateTags = () => {
    return useMutation({
        mutationFn: generateTagsAPI,
        onSuccess: (data) => {
            // console.log("AI Tags Generated:", data.data.tags)
            return data.data.tags;
        },
        onError: (err) => {
            // console.error("Tags Generation Failed:", err)
            return err;
        },
    });
};

export const useRewriteNote = () => {
    return useMutation({
        mutationFn: rewriteNoteAPI,
        onSuccess: (data) => {
            // console.log("AI Rewrite Success:", data.data.rewrittenText)
            return data.data.rewrittenText;
        },
        onError: (err) => {
            // console.error("Rewrite Failed:", err)
            return err;
        },
    });
};


export const useSummerizeNote = () => {
    return useMutation({
        mutationFn: summarizeNoteAPI,
        onSuccess: (data) => {
            // console.log("Summary generated successfully:", data.data.summary)
            return data.data.summary;
        },
        onError: (error) => {
            // console.error("Failed to generate summary:", error)
            return error;
        },
    });
};

export const useChatAssistant = () => {
    return useMutation({
        mutationFn: chatAssistantAPI,
        onSuccess: (data) => {
            // console.log("AI Chat Reply:", data.data.reply)
            return data.data.reply;
        },
        onError: (err) => {
            // console.error("Chat Failed:", err)
            return err;
        },
    });
};
