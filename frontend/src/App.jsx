import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AppRoutes from "./routes/AppRoutes";
import { fetchMe } from "./features/auth/authSlice";
const App = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    if (token) {
      // "I have a token, but I don't know who the user is yet. 
      //  Hey Backend, take this token and tell me who I am."
      dispatch(fetchMe());
    }
  }, [token, dispatch]);

  return <AppRoutes />;
};

export default App;
