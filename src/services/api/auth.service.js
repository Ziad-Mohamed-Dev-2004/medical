import { apiClient } from "./client";

export const authService = {
  login(credentials) {
    return apiClient.post("/auth/login", credentials);
  },

  getProfile() {
    return apiClient.get("/user/profile");
  },

  registerPatient(formData) {
    return apiClient.post("/auth/signup", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  registerNurse(formData) {
    return apiClient.post("/auth/signup", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  confirmEmail(payload) {
    return apiClient.patch("/auth/confirm-email", payload);
  },

  resendOtp(email) {
    return apiClient.patch("/auth/resend-confirm-email", { email });
  },

  logout() {
    return apiClient.post("/user/logout", { flag: 0 });
  },
};
