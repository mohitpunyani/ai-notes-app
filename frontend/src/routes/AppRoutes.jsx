import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { lazy, Suspense } from "react";
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const NoteDetail = lazy(() => import("../pages/NoteDetail"));
const Trash = lazy(() => import("../pages/Trash"));
const Settings = lazy(() => import("../pages/Settings"));

const AppRoutes = () => {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen bg-surface">
        <div className="w-8 h-8 border-[3px] border-brand-200 border-t-brand-600 rounded-full animate-spin" />
      </div>
    }>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trash" element={<Trash />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/note/:id" element={<NoteDetail />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
