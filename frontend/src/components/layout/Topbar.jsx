import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../../features/search/searchSlice";
import { useDebounce } from "../../hooks/useDebounce";
import { useNavigate } from "react-router-dom";

const Topbar = ({ onMenuClick }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const query = useSelector((state) => state.search.query);

  useDebounce(query, 5000);

  return (
    <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-white/40 flex items-center justify-between px-4 lg:px-10 shrink-0 shadow-sm gap-4">

      <div className="flex items-center gap-7 flex-1 max-w-md">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 gap-2 flex items-center justify-center rounded-xl text-gray-500 hover:bg-white/50 hover:text-indigo-600 transition-colors"
        >
          <svg className="w-6 gap-5 px-8 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Search */}
        <div className="relative w-full gap-8 px-2">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="w-4.5 h-5.5 text-indigo-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => dispatch(setQuery(e.target.value))}
            placeholder="Search your notes…"
            className="w-full pl-12 pr-4 py-2.5 bg-white/60 border border-indigo-200/50 rounded-xl text-sm
                       focus:outline-none focus:border-indigo-400 focus:bg-white input-glow
                       transition-all duration-300 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="h-16 flex items-center gap-2 ml-7">

        {/* Settings */}
        <button
          onClick={() => navigate("/settings")}
          className="p-2.5 rounded-xl text-gray-500 hover:bg-white/80 hover:text-indigo-600 hover:shadow-md transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

       


      </div>
    </header>
  );
};

export default Topbar;
