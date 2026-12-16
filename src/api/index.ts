import axios, { AxiosInstance } from "axios";

export const API: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL?.trim() || "http://localhost:3001/api",
});
