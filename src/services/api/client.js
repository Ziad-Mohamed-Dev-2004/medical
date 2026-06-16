import axios from "axios";
import { env } from "@/config/env";
import { STORAGE_KEYS } from "@/utils/constants";

export const apiClient = axios.create({
  baseURL: env.apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.error_message ||
      error?.response?.data?.message ||
      error.message ||
      "حدث خطأ غير متوقع";

    return Promise.reject(
      Object.assign(error, { friendlyMessage: message })
    );
  }
);

export function getErrorMessage(error) {
  const data = error?.response?.data;
  console.error("[getErrorMessage] Server error response:", data);

  if (Array.isArray(data?.message)) {
    return data.message.join(" · ");
  }

  return (
    error?.friendlyMessage ||
    data?.error_message ||
    data?.message ||
    error?.message ||
    "حدث خطأ غير متوقع"
  );
}
