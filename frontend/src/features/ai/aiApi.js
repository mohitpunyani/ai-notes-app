import api from "../../api/axios";
import { endpoints } from "../../api/endpoints";

export const summarizeNoteAPI = (text) => {
    return api.post(endpoints.ai.summarize, { text });
};

export const generateTitleAPI = (text) => {
    return api.post(endpoints.ai.generateTitle, { text });
};

export const generateTagsAPI = (text) => {
    return api.post(endpoints.ai.generateTags, { text });
};

export const rewriteNoteAPI = (text) => {
    return api.post(endpoints.ai.rewrite, { text });
};

export const chatAssistantAPI = (message) => {
    return api.post(endpoints.ai.chat, { message });
};
