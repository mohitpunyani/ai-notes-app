import { useUpdateNote } from "../../hooks/useUpdateNote";
import { useDispatch } from "react-redux";
import { setActiveTag } from "../../features/notes/notesSlice";
import { useNavigate } from "react-router-dom";

import { useRestoreNote } from "../../hooks/useRestoreNote";
import { useDeleteNote } from "../../hooks/useDeleteNote";
import { useSoftDeleteNote } from "../../hooks/useSoftDeleteNote";

const CARD_THEMES = [
  { gradient: "from-indigo-500 to-blue-500", stripe: "bg-linear-to-r from-indigo-500 to-blue-500", glow: "hover:shadow-indigo-500/15" },
  { gradient: "from-purple-500 to-pink-500", stripe: "bg-linear-to-r from-purple-500 to-pink-500", glow: "hover:shadow-purple-500/15" },
  { gradient: "from-amber-500 to-orange-500", stripe: "bg-linear-to-r from-amber-500 to-orange-500", glow: "hover:shadow-amber-500/15" },
  { gradient: "from-emerald-500 to-teal-500", stripe: "bg-linear-to-r from-emerald-500 to-teal-500", glow: "hover:shadow-emerald-500/15" },
  { gradient: "from-rose-500 to-pink-500", stripe: "bg-linear-to-r from-rose-500 to-pink-500", glow: "hover:shadow-rose-500/15" },
  { gradient: "from-cyan-500 to-blue-500", stripe: "bg-linear-to-r from-cyan-500 to-blue-500", glow: "hover:shadow-cyan-500/15" },
];

const NotesCard = ({ note, index = 0, isTrash = false }) => {
  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const { mutate: updateNote } = useUpdateNote();
  const { mutate: restoreNote } = useRestoreNote();
  const { mutate: deleteNote } = useDeleteNote();
  const { mutate: softDeleteNote } = useSoftDeleteNote();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRestore = (e) => {
    e.stopPropagation();
    restoreNote(note._id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirm("Permanently delete this note?")) {
      deleteNote(note._id);
    }
  };

  const handlePin = (e) => {
    e.stopPropagation();
    if (isTrash) return;
    updateNote({ id: note._id, data: { isPinned: !note.isPinned } });
  };

  const handleArchive = (e) => {
    e.stopPropagation();
    if (isTrash) return;
    updateNote({ id: note._id, data: { isArchived: !note.isArchived } });
  };

  const handleMoveToTrash = (e) => {
    e.stopPropagation();
    if (isTrash) return;
    softDeleteNote(note._id);
  };

  return (
    <div
      onClick={() => !isTrash && navigate(`/note/${note._id}`)}
      className={`group bg-white/90 backdrop-blur-xl border ${note.isPinned ? 'border-indigo-500/50 shadow-indigo-500/20' : 'border-white/60'} rounded-2xl overflow-hidden cursor-pointer shadow-xl
                     hover:shadow-2xl ${theme.glow}
                     hover:scale-[1.05] hover:-translate-y-2
                     transition-all duration-500 ease-out relative`}
    >

      {/* Pinned Indicator */}
      {note.isPinned && (
        <div className="absolute top-0 right-0 w-0 h-0 border-t-40 border-r-40 border-t-indigo-500/20 border-r-transparent z-0" />
      )}

      {/* Gradient accent stripe - thicker */}
      <div className={`h-2 ${theme.stripe}`} />

      <div className="p-5 relative z-10">
        {/* Title row */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-gray-900 line-clamp-1 text-[15px] leading-snug group-hover:text-indigo-600 transition-colors flex-1 pr-2">
            {note.title}
          </h3>

          {/* Actions - Visible on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 -mr-2 -mt-1">
            {!isTrash ? (
              <>
                {/* Pin Button */}
                <button
                  onClick={handlePin}
                  className={`p-1.5 rounded-lg hover:bg-indigo-50 transition-colors ${note.isPinned ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400 hover:text-indigo-600'}`}
                  title={note.isPinned ? "Unpin note" : "Pin note"}
                >
                  <svg className="w-4 h-4" fill={note.isPinned ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                </button>

                {/* Archive Button */}
                <button
                  onClick={handleArchive}
                  className={`p-1.5 rounded-lg hover:bg-amber-50 transition-colors ${note.isArchived ? 'text-amber-600 bg-amber-50' : 'text-gray-400 hover:text-amber-600'}`}
                  title={note.isArchived ? "Unarchive note" : "Archive note"}
                >
                  <svg className="w-4 h-4" fill={note.isArchived ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </button>

                {/* Move to Trash Button */}
                <button
                  onClick={handleMoveToTrash}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                  title="Move to Trash"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </>
            ) : (
              <>
                {/* Restore Button */}
                <button
                  onClick={handleRestore}
                  className="p-1.5 rounded-lg hover:bg-green-100 text-gray-400 hover:text-green-600 transition-colors"
                  title="Restore Note"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>

                {/* Delete Forever Button */}
                <button
                  onClick={handleDelete}
                  className="p-1.5 rounded-lg hover:bg-red-100 text-gray-400 hover:text-red-600 transition-colors"
                  title="Delete Forever"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed mb-3">
          {note.content ? note.content.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ') : "No content"}
        </p>

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 z-20 relative">
            {note.tags.map((tag) => (
              <span
                key={tag._id}
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(setActiveTag(tag._id));
                }}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-gray-100 text-gray-600 border border-gray-200 hover:bg-indigo-100 hover:text-indigo-700 hover:border-indigo-200 transition-colors cursor-pointer"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(note.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </div>

          {/* Colored dot indicator */}
          <div className={`w-2.5 h-2.5 rounded-full ${theme.stripe} opacity-60 group-hover:opacity-100 transition-opacity`} />
        </div>
      </div>
    </div>
  );
};

export default NotesCard;
