import { apiClient } from "./client";

export const userService = {
  getProfile() {
    return apiClient.get("/user/profile");
  },

  getShareProfile(userId) {
    return apiClient.get(`/user/${userId}/share-profile`);
  },
};

export function normalizeProfileResponse(response) {
  const data = response?.data;
  return data?.data?.account ?? data?.account ?? data?.data ?? data ?? null;
}
