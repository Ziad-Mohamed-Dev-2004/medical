import { apiClient } from "./client";

export const homeService = {
  getHomeData() {
    return apiClient.get("/home");
  },
};
