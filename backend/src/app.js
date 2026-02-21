import express from "express";
import cors from "cors";
import noteRoutes from "./routes/note.routes.js";
import authRoutes from "./routes/auth.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import rateLimit from "express-rate-limit";
const app = express();

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 requests per 15 mins
  message: "Too many AI requests. Try again later."
});


app.use(cors({origin: true, credentials: true}));
/* MIDDLEWARE */
app.use(express.json());

/* ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/ai", aiRoutes); // ai interation

/* ERROR HANDLER */
app.use(errorHandler);

export default app;

