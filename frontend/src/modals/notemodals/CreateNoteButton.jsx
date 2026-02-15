const CreateNoteButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl text-sm font-bold
                 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40
                 hover:scale-105 active:scale-[0.98]
                 transition-all duration-300"
    >
      <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
      New Note
    </button>
  );
};

export default CreateNoteButton;
