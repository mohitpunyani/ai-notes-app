import api from "../../api/axios";
import { endpoints } from "../../api/endpoints";
export const loginAPI = (data) =>
  api.post(endpoints.auth.login, data);

export const registerAPI = (data) =>
  api.post(endpoints.auth.signup, data);


export const logoutAPI = () =>
  api.post(endpoints.auth.logout);

export const getMeAPI = () =>
  api.get(endpoints.auth.getMe);


