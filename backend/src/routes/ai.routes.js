import express from "express";
import { generateTitle, generateTags, summarizeNote, rewriteNote, chatAssistant } from "../controllers/ai.controller.js";
import { checkAiLimit } from "../middlewares/aiLimit.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.post("/summarize", checkAiLimit, summarizeNote);
router.post("/generate-title", checkAiLimit, generateTitle);
router.post("/generate-tags", checkAiLimit, generateTags);
router.post("/rewrite", checkAiLimit, rewriteNote);
router.post("/chat", checkAiLimit, chatAssistant);

export default router;
