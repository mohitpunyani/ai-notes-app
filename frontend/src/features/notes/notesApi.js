import api from "../../api/axios";
import { endpoints } from "../../api/endpoints";
// Get notes (search + pagination + tag)
export const getNotesAPI = (params) => {
  // Ensure tag is passed correctly
  return api.get(endpoints.notes.getNotes, {
    params: {
      ...params,
      tag: params.tag || undefined // Ensure undef if null
    }
  });
};

// Create note
export const createNoteAPI = (data) =>
  api.post(endpoints.notes.createNote, data);

// Soft delete
export const softDeleteNoteAPI = (id) =>
  api.put(endpoints.notes.softDeleteNote.replace(":id", id));

// Restore note
export const restoreNoteAPI = (id) =>
  api.put(endpoints.notes.restoreNote.replace(":id", id));

// Get trash notes
export const getTrashNotesAPI = () =>
  api.get(endpoints.notes.getTrashNotes);

// Get note by id
export const getNoteByIdAPI = (id) =>
  api.get(endpoints.notes.getNoteById.replace(":id", id));

// Update note
export const updateNoteAPI = (id, data) =>
  api.put(endpoints.notes.updateNote.replace(":id", id), data);

// Delete note
export const deleteNoteAPI = (id) =>
  api.delete(endpoints.notes.deleteNote.replace(":id", id));
