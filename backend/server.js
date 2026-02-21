import app from "./src/app.js";
import dotenv from "dotenv";
dotenv.config(); // Must be first!

import connectDB from "./src/config/db.js";
// console.log("ENV CHECK:", process.env.GROQ_API_KEY);
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
