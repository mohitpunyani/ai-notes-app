import {
  createNoteService,
  getNotesService,
  getNoteByIdService,
  deleteNoteService,
  updateNoteService,
  softDeleteNoteService,
  restoreNoteService,
  getTrashNotesService
} from "../service/note.service.js";

export const createNote = async (req, res, next) => {
  try {
    const note = await createNoteService(req.body, req.user._id);
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
};

export const getNotes = async (req, res, next) => {
  try {
    const notes = await getNotesService(req.user._id, req.query);
    res.json(notes);
  } catch (err) {
    next(err);
  }
};

export const getNoteById = async (req, res, next) => {
  try {
    const note = await getNoteByIdService(req.params.id, req.user._id);
    res.json(note);
  } catch (err) {
    next(err);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    await deleteNoteService(req.params.id, req.user._id);
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    next(err);
  }
};
// update note -> update the note
export const updateNote = async (req, res, next) => {
  try {
    const note = await updateNoteService(req.params.id, req.body, req.user._id);
    res.json({ message: "Note updated successfully", note });
  } catch (err) {
    next(err);
  }
};
// soft delete note -> note is not deleted from DB but it is marked as deleted, note moved to trash

export const softDeleteNote = async (req, res, next) => {
  try {
    const note = await softDeleteNoteService(req.params.id, req.user._id);
    res.json({ message: "Note deleted successfully", note });
  } catch (err) {
    next(err);
  }
};
// get trash notes -> get all the notes that are soft deleted

export const getTrashNotes = async (req, res, next) => {
  try {
    const notes = await getTrashNotesService(req.user._id);
    res.json(notes);
  } catch (err) {
    next(err);
  }
};
// restore note -> note is restored from trash to notes (restore trash notes to notes)

export const restoreNote = async (req, res, next) => {
  try {
    const note = await restoreNoteService(req.params.id, req.user._id);
    res.json({ message: "Note restored successfully", note });
  } catch (err) {
    next(err);
  }
};

