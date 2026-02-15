import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import AuthLayout from "../components/AuthLayout";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated, } = useSelector((s) => s.auth);

  // console.log(user,"user")
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    dispatch(loginUser(form));
  };

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard");
  }, [isAuthenticated, navigate]);

  return (
    <AuthLayout title="Welcome to Punote 👋" subtitle="Sign in to continue to your notes.">
      <form onSubmit={submit} className="space-y-5">
        {/* Email */}
        <div className="space-y-2">
          <label className="text-2xl font-semibold text-gray-700">Email address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              
            </div>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full pl-12 pr-4 py-3 bg-gray-50/80 border-2 border-gray-200 rounded-xl text-sm
                         focus:outline-none focus:border-indigo-500 focus:bg-white input-glow
                         transition-all duration-300 placeholder:text-gray-400"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="text-2xl font-semibold text-gray-700">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            
            </div>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full pl-12 pr-4 py-3 bg-gray-50/80 border-2 border-gray-200 rounded-xl text-sm
                         focus:outline-none focus:border-indigo-500 focus:bg-white input-glow
                         transition-all duration-300 placeholder:text-gray-400"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 text-sm text-red-600 bg-red-50 border border-red-200 p-4 rounded-xl">
            <svg className="w-5 h-5 shrink-0 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          disabled={loading}
          className="w-full relative overflow-hidden bg-linear-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_100%] text-white py-3.5 rounded-xl text-sm font-bold
                     shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40
                     hover:bg-right transition-all duration-500
                     disabled:opacity-50 disabled:cursor-not-allowed
                     active:scale-[0.98]"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Signing in…
            </span>
          ) : "Sign in"}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 font-medium">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
      </form>

      <p className="text-sm text-center mt-4 text-gray-500">
        Don't have an account?{" "}
        <Link to="/register" className="text-indigo-600 font-bold hover:text-purple-600 transition-colors underline decoration-2 underline-offset-2 decoration-indigo-300 hover:decoration-purple-400">
          Create one for free
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
