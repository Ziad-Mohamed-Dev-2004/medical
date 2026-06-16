import { useCallback, useEffect, useState } from "react";
import { bookingStaffService } from "@/services/api/bookingStaff.service";
import { getErrorMessage } from "@/services/api/client";
import {
  BOOKING_STATUS,
  filterBookings,
  getServiceTypeLabel,
  getStatusLabel,
  normalizeBookingsResponse,
} from "@/utils/bookingStaff";
import LoadingSpinner from "@/components/ui/LoadingSpinner/LoadingSpinner";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import BookingStaffCard from "./BookingStaffCard";
import styles from "./bookingStaff.module.css";

export default function BookingStaffListPage({
  title,
  status = BOOKING_STATUS.PENDING,
  serviceType,
  actionLabel = "تفاصيل الطلب",
  detailRoute,
  logResponse = false,
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await bookingStaffService.getAllBookings({
        page: 0,
        size: 20,
        status,
        serviceType,
      });

      const normalized = normalizeBookingsResponse(response);
      const filtered = filterBookings(normalized, { serviceType, status });

      if (logResponse) {
        console.log(`[${title}] GET /booking-staff/ — full response:`, response);
        console.log(`[${title}] GET /booking-staff/ — response.data:`, response.data);
        console.log(`[${title}] GET /booking-staff/ — request filters:`, {
          page: 0,
          size: 20,
          status,
          serviceType,
        });
        console.log(`[${title}] normalized bookings:`, normalized);
        console.log(`[${title}] filtered by serviceType (${serviceType}):`, filtered);
      }

      setBookings(filtered);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [status, serviceType, logResponse, title]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error) {
    return (
      <div className={`container py-5 ${styles.content}`}>
        <ErrorState message={error} onRetry={fetchBookings} />
      </div>
    );
  }

  return (
    <div className={`bg-white ${styles.bookingPage}`}>
      <div className={`container ${styles.content}`}>
        <h2 className={`mn-heading ${styles.pageTitle}`}>{title}</h2>

        {serviceType && (
          <p className={`text-center Gray mb-0 ${styles.filterBadge}`}>
            نوع الخدمة: {getServiceTypeLabel(serviceType)}
            {" · "}
            الحالة: {getStatusLabel(status)}
          </p>
        )}

        {!serviceType && status && (
          <p className={`text-center Gray mb-0 ${styles.filterBadge}`}>
            الحالة: {getStatusLabel(status)}
          </p>
        )}

        <div className="mn-booking-grid py-4">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <BookingStaffCard
                key={booking._id ?? booking.id}
                booking={booking}
                actionLabel={actionLabel}
                actionTo={
                  detailRoute
                    ? `${detailRoute}/${booking._id ?? booking.id}`
                    : undefined
                }
              />
            ))
          ) : (
            <div className="col-12">
              <div className={`py-5 rounded-4 ${styles.borderCard}`}>
                <EmptyState title="لا يوجد طلبات حاليًا" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
