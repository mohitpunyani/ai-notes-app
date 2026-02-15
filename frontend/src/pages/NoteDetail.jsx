import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getNoteByIdAPI } from "../features/notes/notesApi";
import { useUpdateNote } from "../hooks/useUpdateNote";
import AppLayout from "../components/layout/AppLayout";
import TagsInput from "../components/notes-ui/TagsInput";
import RichTextEditor from "../components/notes-ui/RichTextEditor";
import { formatDistanceToNow } from "date-fns";

const NoteDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [selectedTags, setSelectedTags] = useState([]);
    const [isEditing, setIsEditing] = useState(false);

    // Fetch Note
    const { data: note, isLoading, isError } = useQuery({
        queryKey: ["note", id],
        queryFn: async () => {
            const res = await getNoteByIdAPI(id);
            return res.data;
        },
        enabled: !!id,
    });

    // Update Hook
    const { mutate: updateNote, isLoading: isSaving } = useUpdateNote();

    // Sync state with fetched data
    useEffect(() => {
        if (note) {
            setTitle(note.title);
            setContent(note.content);
            setSelectedTags(note.tags || []);
        }
    }, [note]);

    const handleSave = () => {
        updateNote(
            {
                id,
                data: {
                    title,
                    content,
                    tags: selectedTags.map(t => t._id)
                }
            },
            {
                onSuccess: () => {
                    setIsEditing(false);
                }
            }
        );
    };

    const handleBack = () => navigate(-1);

    if (isLoading) {
        return (
            <AppLayout>
                <div className="animate-pulse space-y-4 max-w-3xl mx-auto mt-10">
                    <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-40 bg-gray-200 rounded w-full"></div>
                </div>
            </AppLayout>
        );
    }

    if (isError) {
        return (
            <AppLayout>
                <div className="flex flex-col items-center justify-center h-[50vh]">
                    <h2 className="text-xl font-bold text-gray-800">Note not found</h2>
                    <button onClick={handleBack} className="mt-4 text-indigo-600 hover:underline">
                        Go Back
                    </button>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto animate-fade-in pb-20">
                {/* Toolbar */}
                <div className="flex items-center justify-between mb-8 sticky top-0 bg-white/80 backdrop-blur-md z-10 py-4 border-b border-gray-100">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back
                    </button>

                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-400">
                            {note.updatedAt && `Last edited ${formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}`}
                        </span>
                        {isEditing ? (
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all disabled:opacity-50"
                            >
                                {isSaving ? "Saving..." : "Save Changes"}
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-200 transition-all"
                            >
                                Edit Note
                            </button>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden min-h-[60vh]">
                    {/* Header Image / Pattern (Optional aesthetic touch) */}
                    <div className="h-24 bg-linear-to-r from-indigo-50 to-purple-50 border-b border-gray-100/50"></div>

                    <div className="px-8 py-8 md:px-12">
                        {isEditing ? (
                            <div className="space-y-6">
                                <input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full text-4xl font-extrabold text-gray-900 placeholder:text-gray-300 focus:outline-none bg-transparent"
                                    placeholder="Note Title"
                                    autoFocus
                                />

                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tags</label>
                                    <TagsInput selectedTags={selectedTags} onChange={setSelectedTags} />
                                </div>

                                <RichTextEditor
                                    content={content}
                                    onChange={setContent}
                                />
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
                                    {note.title}
                                </h1>

                                {note.tags && note.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {note.tags.map(tag => (
                                            <span key={tag._id} className="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                #{tag.name}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div
                                    className="prose prose-lg text-gray-600 max-w-none leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: note.content }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default NoteDetail;
