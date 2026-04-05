import axios from "axios";
const BASE_URL = import.meta.env.VITE_BASE_API_PATH

export const api = axios.create({
    baseURL: BASE_URL, 
    headers: {
        'Content-Type': 'application/json',
    },
});
