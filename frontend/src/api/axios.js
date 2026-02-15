import axios from "axios";
import { store } from "../app/store";


const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  // console.log(token , "token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// RESPONSE INTERCEPTOR (optional but good)

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (
//       error.response?.status === 401 &&
//       store.getState().auth.token
//     ) {
//       // optional: only logout if token existed
//       localStorage.removeItem("token");
//       store.getState().auth.user = null;
//       store.getState().auth.isAuthenticated = false;
//       window.location.replace("/login");
//     }

//     return Promise.reject(error);
//   }
// );
export default api;
