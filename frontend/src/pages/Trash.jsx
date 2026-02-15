import { useTrashNotes } from "../hooks/useTrashNotes";
import AppLayout from "../components/layout/AppLayout";
import NotesGrid from "../components/notes-ui/NotesGrid";
import NotesSkeleton from "../components/notes-ui/NotesSkeleton";
import EmptyState from "../components/notes-ui/EmptyState";

const Trash = () => {
    const { data: notes, isLoading, isError } = useTrashNotes();
    // We can add "Empty Trash" functionality later if backend supports it.

    if (isLoading) return <NotesSkeleton />;

    if (isError) {
        return (
            <AppLayout>
                <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                    <p className="text-red-500 text-lg font-semibold">Failed to load trash.</p>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="mb-8">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Trash</h1>
                <p className="text-gray-500 text-sm">
                    {notes?.length > 0
                        ? `Connect with your inner minimalist. ${notes.length} deleted items.`
                        : "Trash is empty."}
                </p>
            </div>

            {notes?.length > 0 ? (
                <NotesGrid notes={notes} isTrash={true} />
            ) : (
                <EmptyState
                    title="Trash is Empty"
                    message="Deleted notes will appear here."
                    icon={
                        <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    }
                />
            )}
        </AppLayout>
    );
};

export default Trash;
