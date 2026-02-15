import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../../features/notes/notesSlice";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  {
    label: "All Notes",
    value: "all",
    icon: (isActive) => (
      <svg className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    )
  },
  {
    label: "Favorites",
    value: "pinned",
    icon: (isActive) => (
      <svg className={`w-5 h-5 transition-colors ${isActive ? 'text-amber-500 fill-amber-500' : 'text-gray-400 group-hover:text-amber-500'}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    )
  },
  {
    label: "Archive",
    value: "archived",
    icon: (isActive) => (
      <svg className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3.251l00 .008v.008M12 10.75h.008v.008H12V10.75zM21 12c0 1.242-4.03 2.25-9 2.25s-9-1.008-9-2.25M21 7.5c0 1.242-4.03 2.25-9 2.25s-9-1.008-9-2.25M2.25 7.5c0 1.242 4.03 2.25 9 2.25s9-1.008 9-2.25" />
      </svg>
    )
  },
  {
    label: "Trash",
    value: "trash",
    icon: (isActive) => (
      <svg className={`w-5 h-5 transition-colors ${isActive ? 'text-red-500' : 'text-gray-400 group-hover:text-red-500'}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
      </svg>
    )
  },
];

const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const activeFilter = useSelector((state) => state.notes.filter);

  const handleNavigation = (value) => {
    if (value === "trash") {
      navigate("/trash");
    } else {
      navigate("/dashboard");
      dispatch(setFilter(value));
    }
    if (onClose && window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={onClose}
      />

      <aside className={`gap-5 flex flex-col shrink-0 bg-white/80 backdrop-blur-2xl border-r border-gray-100 w-[280px]
        fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out
        md:static md:z-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        ${isOpen ? "md:w-[280px] md:translate-x-0 md:opacity-100" : "md:w-0 md:overflow-hidden md:opacity-0"}
      `}>
        {/* Brand */}
        <div className="p-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Punote
              </h1>
              <p className="text-sm font-medium text-gray-900">Capture your thoughts</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-16 overflow-y-auto">
          <div className="grid top-10 bottom-4 grid-cols gap-6 py-16 px-9">
            {navItems.map((item) => {
              const isTrash = item.value === "trash";
              const isActive = isTrash
                ? location.pathname === "/trash"
                : location.pathname === "/dashboard" && activeFilter === item.value;

              return (
                <button
                  key={item.value}
                  onClick={() => handleNavigation(item.value)}
                  className={`top-10 cursor-pointer flex flex-col items-center gap-2.5 px-3 py-15 rounded-xl text-[12px] font-semibold transition-all duration-200 group ${isActive
                    ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-200/50"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                >
                  {item.icon(isActive)}

                  <span className="text-center leading-tight">{item.label}</span>

                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* User Profile (Simplified/Clean) */}
        <div className="p-4 border-t border-gray-100 mt-auto">
          <button
            onClick={() => {
              navigate("/settings");
             
            }}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-colors group text-left"
          >
            <div className="w-9 h-9 rounded-full bg-linear-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-pink-500/20">
              ME
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-700 truncate group-hover:text-gray-900">My Account</p>
              <p className="text-[11px] font-medium text-gray-400 truncate">Free Plan</p>
            </div>
            <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
