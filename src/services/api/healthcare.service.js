import { apiClient } from "./client";

export const healthcareService = {
  getHealthcareList() {
    return apiClient.get("/healthcare");
  },

  getHealthcareById(id) {
    return apiClient.get(`/healthcare/${id}`);
  },

  getChildcareList() {
    return apiClient.get("/childcare");
  },

  getChildcareById(id) {
    return apiClient.get(`/childcare/${id}`);
  },
};
