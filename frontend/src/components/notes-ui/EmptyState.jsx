const EmptyState = ({
  title = "No notes yet",
  message = "Your workspace is empty. Start capturing your brilliant ideas by clicking the button above.",
  icon
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[55vh] text-center animate-fade-in">
      {/* Floating illustration */}
      <div className="relative mb-10">
        <div className="w-32 h-32 rounded-3xl bg-linear-to-br from-indigo-100 to-purple-100 flex items-center justify-center animate-float shadow-xl shadow-indigo-200/50">
          {icon || (
            <svg className="w-16 h-16 text-indigo-400" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          )}
        </div>
        {/* Decorative dots */}
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-pink-400 animate-bounce opacity-80" />
        <div className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full bg-amber-400 animate-bounce opacity-70" style={{ animationDelay: '0.3s' }} />
        <div className="absolute top-1/2 -right-5 w-3 h-3 rounded-full bg-cyan-400 animate-bounce opacity-60" style={{ animationDelay: '0.6s' }} />
      </div>

      <h3 className="text-2xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
        {title}
      </h3>
      <p className="text-gray-500 text-sm max-w-sm leading-relaxed mb-6">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
