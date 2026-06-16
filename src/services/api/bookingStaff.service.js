import { apiClient } from "./client";
import { buildBookingUpdatePayload } from "@/utils/bookingStaff";

export const bookingStaffService = {
  addBooking(payload) {
    return apiClient.post("/booking-staff", payload);
  },

  getAllBookings({ page = 0, size = 20, status, serviceType } = {}) {
    const filters = { page, size };
    if (status) filters.status = status;
    if (serviceType) filters.serviceType = serviceType;

    return apiClient.request({
      method: "GET",
      url: "/booking-staff/",
      params: filters,
      data: filters,
    });
  },

  getMyBookings() {
    return apiClient.get("/booking-staff/my");
  },

  updateBooking(id, booking, status) {
    const payload = { status };

    if (import.meta.env.DEV) {
      console.log(`[updateBooking] PUT /booking-staff/${id}`, payload);
    }

    return apiClient.put(`/booking-staff/${id}`, payload);
  },

  updateStatus(id, status, booking) {
    return this.updateBooking(id, booking, status);
  },

  deleteBooking(id) {
    return apiClient.delete(`/booking-staff/${id}`);
  },
};
