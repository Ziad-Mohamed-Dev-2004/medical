import BookingStaffListPage from "@/Components/bookingStaff/BookingStaffListPage";
import {
  BOOKING_STATUS,
  SERVICE_TYPES,
} from "@/utils/bookingStaff";
import { ROUTES } from "@/utils/constants";

export default function ChildrenNursery() {
  return (
    <BookingStaffListPage
      title="طلبات حجز حضانات الأطفال"
      status={BOOKING_STATUS.PENDING}
      serviceType={SERVICE_TYPES.NEWBORN_CARE}
      detailRoute={ROUTES.BOOKING_STAFF_DETAIL}
      logResponse={import.meta.env.DEV}
    />
  );
}
