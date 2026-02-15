import Note from "../models/note.models.js";
import Tag from "../models/tag.models.js";

export const createNoteService = async (data, userId) => {
  const note = { ...data, user: userId }; // add user id or owner to the note
  if (!data.title || !data.content) {
    throw new Error("Title and content are required");
  }
  const createdNote = await Note.create(note); // return the created note which is created by mongoose in mongodb
  return await createdNote.populate("tags"); // populate is like join in sql
};

// get all notes of a logged in user
// export const getNotesService = async (userId) => {
//   const notes = await Note.find({ user: userId }).sort({ createdAt: -1 }).lean();
//   return notes;
// };

// get all notes of a logged in user (search + pagination + filter)
export const getNotesService = async (userId, query) => {
  const { search = "", page = 1, limit = 10, filter: filterType = "all", tag, date } = query;

  const skip = (page - 1) * limit;
  // Page	Skip
  // 1	0
  // 2	10
  // 3	20

  // Build the base filter
  const filter = {
    user: userId,
  };

  // Apply filter type (all, pinned, archived, trash)
  switch (filterType) {
    case "trash":
      filter.isDeleted = true;
      break;
    case "pinned":
      filter.isDeleted = false;
      filter.isPinned = true;
      break;
    case "archived":
      filter.isDeleted = false;
      filter.isArchived = true;
      break;
    case "all":
    default:
      filter.isDeleted = false;
      // filter.isPinned = { $ne: true }; // Removed to include pinned notes in "all"
      filter.isArchived = { $ne: true }; // Exclude archived notes from "all"
      break;
  }

  // Add tag filter if provided
  // if (query.tag) {
  //   filter.tags = query.tag;
  // }
  if (query.tag) {
    // Check if query.tag matches ObjectId format
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(query.tag);

    let tag;
    if (isObjectId) {
      tag = await Tag.findOne({ _id: query.tag, user: userId });
    } else {
      tag = await Tag.findOne({ name: query.tag, user: userId });
    }

    if (!tag) {
      return { notes: [], pagination: { total: 0, page: Number(page), limit: Number(limit), totalPages: 0 } };
    }
    filter.tags = tag._id;
  }

  // Add date filter if provided (format: YYYY-MM-DD)
  if (query.date) {
    const startOfDay = new Date(query.date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(query.date);
    endOfDay.setHours(23, 59, 59, 999);

    filter.createdAt = {
      $gte: startOfDay,
      $lte: endOfDay
    };
  }

  // Add search filter if provided for name (tag), title, content and tags
  if (search) {
    // Find tags that match the search query
    const matchingTags = await Tag.find({
      name: { $regex: search, $options: "i" },
      user: userId
    }).select('_id');

    const matchingTagIds = matchingTags.map(t => t._id);

    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } },
      { tags: { $in: matchingTagIds } } // Also match notes with these tags
    ];
  }

  // console.log("Filter applied:", JSON.stringify(filter, null, 2));

  // with promise.all Both queries start together.

  // ✔ Faster
  // ✔ More optimized
  const [notes, total] = await Promise.all([
    Note.find(filter) // query 1
      .sort({ isPinned: -1, createdAt: -1 }) // Sort by Pinned firs by descending order, then Newest
      // Pinned newest  Pinned older Unpinned newest Unpinned older
      .skip(skip)
      .limit(Number(limit)) // limit 10 docs only
      .populate("tags")
      //       Without populate:
      // tags: ["65ab2341...", "65ab5678..."]
      // With populate:
      // tags: [
      //   { _id: "...", name: "Work", color: "blue" },
      //   { _id: "...", name: "Personal", color: "gray" }
      // ]
      .lean(), // Returns plain JS object.
    Note.countDocuments(filter), // query 2
  ]);

  // console.log("Fetched notes count:", notes.length);
  // if (notes.length > 0) {
  //   console.log("Sample note tags:", JSON.stringify(notes[0].tags, null, 2));
  // }

  return {
    notes,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};


// get a single note of a logged in user
export const getNoteByIdService = async (id, userId) => {
  const note = await Note.findOne({ _id: id, user: userId }).populate("tags").lean();
  // 🟢 What populate("tags") Does
  // .populate("tags")
  // Mongoose automatically:
  // Takes tag IDs from note
  // Goes to Tag collection
  // Fetches matching tag documents
  // Replaces IDs with full objects
  // Now response becomes:
  // {
  //   "_id": "note123",
  //   "title": "Meeting Notes",
  //   "content": "Discuss project",
  //   "tags": [
  //     { "_id": "tag1id", "name": "Work", "color": "blue" },
  //     { "_id": "tag2id", "name": "Personal", "color": "gray" }
  //   ]
  // }
  if (!note) {
    throw new Error("Note not found");
  }
  return note;
};

// delete a note of a logged in user
export const deleteNoteService = async (id, userId) => {
  const note = await Note.findOneAndDelete({ _id: id, user: userId });
  if (!note) {
    throw new Error("Note not found");
  }
};

// update a note of a logged in user
export const updateNoteService = async (id, data, userId) => {
  const note = await Note.findOneAndUpdate({ _id: id, user: userId }, data, { new: true }).populate("tags");
  if (!note) {
    throw new Error("Note not found");
  }
  return note;
};
export const softDeleteNoteService = async (id, userId) => {
  const note = await Note.findOneAndUpdate({ _id: id, user: userId }, { isDeleted: true, deletedAt: Date.now() }, { new: true }).populate("tags");
  if (!note) {
    throw new Error("Note not found");
  }
  return note;
};
export const getTrashNotesService = async (userId) => {
  const notes = await Note.find({ user: userId, isDeleted: true }).sort({ createdAt: -1 }).populate("tags").lean();
  return notes;
};
export const restoreNoteService = async (id, userId) => {
  const note = await Note.findOneAndUpdate({ _id: id, user: userId }, { isDeleted: false, deletedAt: null }, { new: true }).populate("tags");
  if (!note) {
    throw new Error("Note not found");
  }
  return note;
};