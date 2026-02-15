import { useDispatch, useSelector } from "react-redux";
import { registerUser, clearAuthError } from "../features/auth/authSlice";
import AuthLayout from "../components/AuthLayout";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState({});
  const { loading, isAuthenticated, error: authError } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    // redirecct to login page if user already exist and try to register
    if (isAuthenticated) navigate("/dashboard");
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    if (authError) dispatch(clearAuthError());
    const { name, value } = e.target;

    // Update form state
    setForm((prev) => ({ ...prev, [name]: value }));

    // Instant Validation logic
    let newErrors = { ...error };

    if (name === "name") {
      if (!value.trim()) {
        newErrors.name = "Name is required";
      } else {
        delete newErrors.name;
      }
    }

    if (name === "email") {
      if (!value.includes("@")) {
        newErrors.email = "Email must contain @";
      } else {
        delete newErrors.email;
      }
    }

    if (name === "password") {
      if (value.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      } else {
        delete newErrors.password;
      }
    }

    setError(newErrors);
  };

  const submit = async (e) => {
    e.preventDefault();
    // Final validation before submit
    if (Object.keys(error).length === 0 && form.name && form.email && form.password) {
      try {
        await dispatch(registerUser(form)).unwrap();
        alert("Account created successfully! Please log in.");
        navigate("/login");
      } catch (err) {
        console.error("Signup failed:", err);
      }
    }
  };

  return (
    <AuthLayout title="Join Punote" subtitle="Structure your work with AI">
      <form onSubmit={submit} className="space-y-6 mt-8">
        {/* Name */}
        <div className="space-y-2">
          <label className="text-2xl font-semibold text-gray-700">Full name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">

            </div>
            <input
              name="name"
              value={form.name}
              placeholder="Your full name"
              className={`w-full pl-12 pr-4 py-3 bg-gray-50/80 border-2 ${error.name ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-indigo-500'} rounded-xl text-sm
                         focus:outline-none focus:bg-white transition-all duration-300 placeholder:text-gray-400`}
              onChange={handleChange}
            />
          </div>
          {error.name && <p className="text-xs text-red-500 font-medium ml-1">{error.name}</p>}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-2xl font-semibold text-gray-700">Email address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">

            </div>
            <input
              type="email"
              name="email"
              value={form.email}
              placeholder="Your email address"
              className={`w-full pl-12 pr-4 py-3 bg-gray-50/80 border-2 ${error.email ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-indigo-500'} rounded-xl text-sm
                         focus:outline-none focus:bg-white transition-all duration-300 placeholder:text-gray-400`}
              onChange={handleChange}
            />
          </div>
          {error.email && <p className="text-xs text-red-500 font-medium ml-1">{error.email}</p>}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="text-2xl font-semibold text-gray-700">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">

            </div>
            <input
              type="password"
              name="password"
              value={form.password}
              placeholder="Min 6 characters"
              className={`w-full pl-12 pr-4 py-3 bg-gray-50/80 border-2 ${error.password ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-indigo-500'} rounded-xl text-sm
                         focus:outline-none focus:bg-white transition-all duration-300 placeholder:text-gray-400`}
              onChange={handleChange}
            />
          </div>
          {error.password && <p className="text-xs text-red-500 font-medium ml-1">{error.password}</p>}
        </div>

        {/* Backend Error */}
        {authError && (
          <div className="flex items-center gap-3 text-sm text-red-600 bg-red-50 border border-red-200 p-4 rounded-xl">
            <svg className="w-5 h-5 shrink-0 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            {authError}
          </div>
        )}

        {/* Submit */}
        <button
          disabled={loading || Object.keys(error).length > 0}
          className="w-full overflow-hidden bg-linear-to-r top-2 py-4 mt-2 from-purple-900 via-indigo-600 to-purple-600 bg-[length:200%_100%] text-white py-3.5 rounded-xl text-sm font-bold
                     shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40
                     hover:bg-right transition-all duration-500
                     disabled:opacity-50 disabled:cursor-not-allowed
                     active:scale-[0.98]"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Creating account…
            </span>
          ) : "Create account"}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 font-medium">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
      </form>

      <p className="text-sm text-center mt-4 text-gray-500">
        Already have an account?{" "}
        <Link to="/login" className="text-indigo-600 font-bold hover:text-purple-600 transition-colors underline decoration-2 underline-offset-2 decoration-indigo-300 hover:decoration-purple-400">
          Sign in instead
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
