import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URI, // backend URL
});

export default API;
