// src/components/notes/NotesGrid.jsx
import EmptyState from "./EmptyState";
import NotesCard from "./NotesCard";

const NotesGrid = ({ notes, isTrash = false }) => {
  if (!notes || notes.length === 0) {
    return <EmptyState />;
  }

  const pinnedNotes = notes.filter((n) => n.isPinned); // get all pinned notes
  const otherNotes = notes.filter((n) => !n.isPinned); // get all other notes

  // If we have both pinned and other notes, show sections
  if (!isTrash && pinnedNotes.length > 0 && otherNotes.length > 0) {
    return (
      <div className="space-y-8 animate-fade-in">
        {/* Pinned Section */}
        <section>
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Pinned
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
            {pinnedNotes.map((note, i) => (
              <NotesCard key={note._id} note={note} index={i} />
            ))}
          </div>
        </section>

        {/* Others Section */}
        <section>
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Others
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
            {otherNotes.map((note, i) => (
              <NotesCard key={note._id} note={note} index={i + pinnedNotes.length} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Otherwise just show standard grid
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
      {notes.map((note, i) => (
        <NotesCard key={note._id} note={note} index={i} isTrash={isTrash} />
      ))}
    </div>
  );
};

export default NotesGrid;
