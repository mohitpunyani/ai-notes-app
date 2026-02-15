import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { createTag, getTags, deleteTag, updateTag } from "../controllers/tag.controller.js";

const router = express.Router();

router.use(protect); // Ensure all routes are protected

// CRUD routes for tags
router.get("/getTags", getTags);
router.post("/createTag", createTag);
router.delete("/deleteTag/:id", deleteTag);
router.put("/updateTag/:id", updateTag); // Added update route for renaming or changing color

export default router;
