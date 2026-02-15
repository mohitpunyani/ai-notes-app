import { useDispatch, useSelector } from "react-redux";
import AppLayout from "../components/layout/AppLayout";
import { logoutUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const Settings = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate("/login");
    };

    return (
        <AppLayout>
            <div className=" max-w-2xl mx-auto flex flex-col ">

                {/* Profile Section */}
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-white/60 shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-800  flex items-center gap-2">
                        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profile Information
                    </h2>

                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-full bg-linear-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-indigo-500/30">
                            {user?.username?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                            <p className="text-gray-900 font-bold text-lg">{user?.username || "User"}</p>
                            <p className="text-gray-500">{user?.email || "user@example.com"}</p>
                            <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-200">
                                Free Plan
                            </span>
                        </div>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-white/60 shadow-lg">
                    <h2 className="text-xl font-semibold text-red-600">Danger Zone</h2>
                    <p className="text-gray-600 mb-6 text-sm">Sign out of your account on this device.</p>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 hover:bg-red-100/80 hover:scale-[1.02] rounded-xl font-semibold transition-all duration-300 border border-red-100 shadow-sm"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Log Out
                    </button>
                </div>

            </div>
        </AppLayout>
    );
};

export default Settings;
