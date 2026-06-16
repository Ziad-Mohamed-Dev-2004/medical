import BookingStaffListPage from "@/Components/bookingStaff/BookingStaffListPage";
import {
  BOOKING_STATUS,
  SERVICE_TYPES,
} from "@/utils/bookingStaff";
import { ROUTES } from "@/utils/constants";

export default function CentralCare() {
  return (
    <BookingStaffListPage
      title="طلبات حجز العناية المركزة"
      status={BOOKING_STATUS.PENDING}
      serviceType={SERVICE_TYPES.ELDERLY_CARE}
      detailRoute={ROUTES.BOOKING_STAFF_DETAIL}
      logResponse={import.meta.env.DEV}
    />
  );
}
