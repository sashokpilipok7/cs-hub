import axios from "axios";
import { getAuthToken, removeAuthToken } from "./auth";
import { routes } from "@/constants";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export const api_hub = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_HUB,
  timeout: 10000,
});

api_hub.interceptors.request.use(
  (req) => {
    const token = getAuthToken();
    req.headers.Authorization = `Bearer ${token}` || "";

    return req;
  },
  (error) => Promise.reject(error),
);

api_hub.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      removeAuthToken();
      window.location.href = routes.adminLogin;
    }
    return Promise.reject(error);
  },
);
