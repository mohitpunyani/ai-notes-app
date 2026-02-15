import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import {
  createNote,
  getNotes,
  getNoteById,
  deleteNote,
  softDeleteNote,
  getTrashNotes,
  restoreNote,
  updateNote,
} from "../controllers/note.controller.js";
// validation middleware
import { validateNote } from "../middlewares/validate.middleware.js";

const router = express.Router();

// validation middleware for creating a note
router.use(protect); // here we verify the token and then given the access to the notes routes
// router.post("/", validateNote); // Removed/Commented as we use specific routes now
// CRUD routes for notes

router.post("/createNote", validateNote, createNote); // added validation here
router.get("/getNotes", getNotes);
router.get("/getTrashNotes", getTrashNotes);
router.put("/restoreNote/:id", restoreNote);
router.put("/softDeleteNote/:id", softDeleteNote); // Fixed consistently to camelCase
router.get("/getNoteById/:id", getNoteById);   
router.put("/updateNote/:id", updateNote); // update note (Update a specific note. Internally : update the note)
router.delete("/deleteNote/:id", deleteNote); // delete note (Permanently delete a note. Internally : delete the note)
// Soft Delete
// DELETE /api/notes/:id
// → Note moved to trash

// Get Trash
// GET /api/notes/trash
// → Only deleted notes which is in trash

// Restore
// PUT /api/notes/:id/restore
// → Note restored
export default router;
