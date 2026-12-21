import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export const api_hub = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_HUB,
});
