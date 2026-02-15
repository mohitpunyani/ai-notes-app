import api from "../../api/axios";
import { endpoints } from "../../api/endpoints";

// Get all tags
export const getTagsAPI = () => api.get(endpoints.tags.getTags);

// Create tag
export const createTagAPI = (data) => api.post(endpoints.tags.createTag, data);

// Delete tag
export const deleteTagAPI = (id) => api.delete(endpoints.tags.deleteTag.replace(":id", id));

// Update tag
export const updateTagAPI = (id, data) => api.put(endpoints.tags.updateTag.replace(":id", id), data);
