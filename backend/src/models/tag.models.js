import mongoose from "mongoose";

const tagSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        color: { type: String, default: "gray" }, // e.g., 'red', 'blue', 'gray' or hex code
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    },
    { timestamps: true }
);

// Ensure unique tag names per user or same user cannot create duplicate tag, different user can create same tag 
tagSchema.index({ name: 1, user: 1 }, { unique: true });

export default mongoose.model("Tag", tagSchema);
