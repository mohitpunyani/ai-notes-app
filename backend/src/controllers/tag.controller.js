import { createTagService, getTagsService, deleteTagService, updateTagService } from "../service/tag.service.js";

// create tag
export const createTag = async (req, res, next) => {
    try {
        // console.log("Creating tag:", req.body, "for user:", req.user._id);
        const tag = await createTagService(req.body, req.user._id);
        res.status(201).json(tag);
    } catch (err) {
        next(err);
    }
};

// get tags
export const getTags = async (req, res, next) => {
    try {
        const tags = await getTagsService(req.user._id);
        // console.log(tags);
        res.json(tags);
    } catch (err) {
        next(err);
    }
};

// delete tag
export const deleteTag = async (req, res, next) => {
    try {
        await deleteTagService(req.params.id, req.user._id);
        res.json({ message: "Tag deleted successfully" });
    } catch (err) {
        next(err);
    }
};

// update tag
export const updateTag = async (req, res, next) => {
    try {
        const tag = await updateTagService(req.params.id, req.body, req.user._id);
        res.json(tag);
    } catch (err) {
        next(err);
    }
};
