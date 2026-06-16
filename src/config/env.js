const API_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
  "https://medical-nest-back-end.vercel.app";

export const env = {
  apiUrl: API_URL,
  isDev: import.meta.env.DEV,
};
