const NotesSkeleton = () => {
  return (
    <div className="flex h-screen bg-linear-to-br from-slate-100 via-indigo-50/50 to-purple-50/40">
      {/* Sidebar skeleton */}
      <div className="w-[270px] bg-linear-to-b from-sidebar to-sidebar/80 hidden md:block shrink-0" />
      {/* Content */}
      <div className="flex-1">
        {/* Topbar skeleton */}
        <div className="h-16 glass border-b border-white/30" />
        <div className="p-6 lg:p-10">
          {/* Header skeleton */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="h-9 w-44 rounded-xl animate-shimmer mb-2" />
              <div className="h-4 w-60 rounded-lg animate-shimmer" />
            </div>
            <div className="h-12 w-32 rounded-xl animate-shimmer" />
          </div>  

          {/* Grid skeleton */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden">
                <div className="h-1.5 animate-shimmer" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-3/4 rounded-lg animate-shimmer" />
                  <div className="space-y-2">
                    <div className="h-3 w-full rounded animate-shimmer" />
                    <div className="h-3 w-5/6 rounded animate-shimmer" />
                    <div className="h-3 w-2/3 rounded animate-shimmer" />
                  </div>
                  <div className="h-3 w-1/4 rounded animate-shimmer mt-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesSkeleton;
