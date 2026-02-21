export const endpoints = {
    auth: {
        login: "/auth/login",
        signup: "/auth/signup",
        logout: "/auth/logout",
        getMe: "/auth/me",
    },
    notes: {
        getNotes: "/notes/getNotes",
        createNote: "/notes/createNote",
        updateNote: "/notes/updateNote/:id",
        deleteNote: "/notes/deleteNote/:id",
        softDeleteNote: "/notes/softDeleteNote/:id",
        getTrashNotes: "/notes/getTrashNotes",
        restoreNote: "/notes/restoreNote/:id",
        getNoteById: "/notes/getNoteById/:id",
    },
    tags: {
        createTag: "/tags/createTag",
        getTags: "/tags/getTags",
        updateTag: "/tags/updateTag/:id",
        deleteTag: "/tags/deleteTag/:id",
    },
    ai: {
        summarize: "/ai/summarize",
        generateTitle: "/ai/generate-title",
        generateTags: "/ai/generate-tags",
        rewrite: "/ai/rewrite",
        chat: "/ai/chat",

    },
   
    
    
 
}
