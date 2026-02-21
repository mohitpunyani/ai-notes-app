import { useNotes } from "../hooks/useNotes";
import AppLayout from "../components/layout/AppLayout";
import NotesGrid from "../components/notes-ui/NotesGrid";
import NotesSkeleton from "../components/notes-ui/NotesSkeleton";
import CreateNoteButton from "../modals/notemodals/CreateNoteButton";
import CreateNoteModal from "../modals/notemodals/CreateNoteModal";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setActiveTag, setPage } from "../features/notes/notesSlice";
import { useTags } from "../hooks/useTags";
import DatePicker from "../components/filters/DatePicker";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError } = useNotes();
  const activeTagId = useSelector((state) => state.notes.activeTag);
  const { data: tagsData } = useTags();
  const dispatch = useDispatch();

  const filter = useSelector((state) => state.notes.filter);
  console.log("Type of tags:", typeof tagsData);
  console.log("Value of tags:", tagsData);
  const tags = tagsData?.tags || []; // Safely access tags and default to empty array
  const activeTag = tags.find(t => t._id === activeTagId);

  // Safely extract notes and pagination
  const notes = data?.notes || [];
  const pagination = data?.pagination || { total: 0, totalPages: 0, page: 1 };
  const getTitle = () => {
    switch (filter) {
      case "archived": return "Archived Notes";
      case "pinned": return "Favorites";
      case "trash": return "Trash"; // Should technically utilize the Trash page, but just in case
      default: return "My Notes";
    }
  };

  if (isLoading) return <NotesSkeleton />;
  if (isError)
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[55vh] text-center animate-fade-in">
          <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-red-100 to-pink-100 flex items-center justify-center mb-6 shadow-lg shadow-red-200/50 animate-float">
            <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h3>
          <p className="text-sm text-gray-500 mb-6">We couldn't load your notes. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/25 hover:scale-105 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </AppLayout>
    );

  return (
    <AppLayout>
      {/* Header */}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-extrabold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-1">
            {getTitle()}
          </h1>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            {activeTag ? (
              <span className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100">
                Filtered by: <span className="font-bold">#{activeTag.name}</span>
                <button
                  onClick={() => dispatch(setActiveTag(null))}
                  className="w-5 h-5 flex items-center justify-center rounded-full bg-indigo-200 hover:bg-indigo-300 transition-colors text-indigo-800"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ) : !data ? null : (
              notes.length === 0
                ? "Create your first note to get started ✨"
                : `${pagination.total} ${pagination.total === 1 ? "note" : "notes"}`
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <DatePicker />
          {filter !== 'archived' && filter !== 'trash' && (
            <CreateNoteButton onClick={() => setOpen(true)} />
          )}
        </div>
      </div>

      <NotesGrid notes={notes} />

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          <button
            onClick={() => dispatch(setPage(pagination.page - 1))}
            disabled={pagination.page === 1}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            onClick={() => dispatch(setPage(pagination.page + 1))}
            disabled={pagination.page === pagination.totalPages}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {open && <CreateNoteModal onClose={() => setOpen(false)} />}
    </AppLayout>
  );
};

export default Dashboard;
