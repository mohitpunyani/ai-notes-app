import Tag from "../models/tag.models.js";
import Note from "../models/note.models.js";

// create tag
export const createTagService = async (data, userId) => {
    if (!data.name) {
        throw new Error("Tag name is required");
    }
    // Check if tag already exists for this user
    const existingTag = await Tag.findOne({ name: data.name, user: userId });
    if (existingTag) {
        return existingTag;
    }
    // if no create new tag
    const tag = await Tag.create({ ...data, user: userId });
    return tag;
};

// get tags
export const getTagsService = async (userId) => {
    const tags = await Tag.find({ user: userId }).sort({ name: 1 }); // sort by ascending order
    return tags;
};

// delete tag
export const deleteTagService = async (tagId, userId) => {
    const tag = await Tag.findOneAndDelete({ _id: tagId, user: userId });
    if (!tag) {
        throw new Error("Tag not found");
    }
    // Cleanup: Remove this tag from all notes that have it
    await Note.updateMany({ user: userId, tags: tagId }, { $pull: { tags: tagId } });

    return tag;
};

// update tag
export const updateTagService = async (tagId, data, userId) => {
    const tag = await Tag.findOneAndUpdate({ _id: tagId, user: userId }, data, { new: true });
    if (!tag) {
        throw new Error("Tag not found");
    }
    return tag;
}
