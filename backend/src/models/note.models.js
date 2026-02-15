import mongoose from "mongoose";
import Tag from "./tag.models.js";
const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    // mongoose.Schema.Types.ObjectId is used to store the reference of the user
    // ref: "User" is used to refer to the User model , this makes notes connected to user
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
    // In the Model: You define the link using ref: "Tag".
    // In the DB: You store just the IDs: ['65d8...', '65d9...'].
    // In the Service: You use .populate("tags") to turn those IDs into full Tag data.
    isPinned: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },

  },
  { timestamps: true }
);

export default mongoose.model("Note", noteSchema);
// 🧠 Now each note belongs to a user.
