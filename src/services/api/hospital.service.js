import { apiClient } from "./client";

export const hospitalService = {
  getDashboardHome() {
    return apiClient.get("/hospital-account/home");
  },

  getPlaces() {
    return apiClient.get("/hospital-account/home/places");
  },

  updatePlace(id, payload) {
    return apiClient.patch(`/hospital-account/home/places/${id}`, payload);
  },
};
