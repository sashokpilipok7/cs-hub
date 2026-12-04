import axios from "axios";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export const apiv2 = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL_V2,
});

export const api_hub = axios.create({
    baseURL: process.env.NEXT_HUB_API_URL_V2,
})
