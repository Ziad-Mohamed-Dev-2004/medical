import { apiClient } from "./client";

export const bookingService = {
  getBookings() {
    return apiClient.get("/booking");
  },

  bookIcu(healthcareId, payload) {
    return apiClient.post(`/healthcare/${healthcareId}/book`, payload);
  },

  bookChildcare(childcareId, payload) {
    return apiClient.post(`/childcare/${childcareId}/book`, payload);
  },
};
