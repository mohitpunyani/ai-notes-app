import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import AiChatWidget from "../components/notes-ui/AiChatWidget";

const ProtectedRoute = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Outlet />
      <AiChatWidget />
    </>
  );
};

export default ProtectedRoute;
