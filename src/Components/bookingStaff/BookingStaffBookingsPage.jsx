import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { bookingStaffService } from "@/services/api/bookingStaff.service";
import { getErrorMessage } from "@/services/api/client";
import {
  BOOKING_STATUS,
  filterBookings,
  getBookingId,
  getStatusLabel,
  normalizeBookingsResponse,
} from "@/utils/bookingStaff";
import LoadingSpinner from "@/components/ui/LoadingSpinner/LoadingSpinner";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import Alert from "@/components/ui/Alert/Alert";
import BookingStaffCard from "./BookingStaffCard";
import BookingDetailsModal from "./BookingDetailsModal";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import styles from "./bookingStaff.module.css";

export default function BookingStaffBookingsPage({
  title,
  status,
  emptyTitle,
  allowDelete = false,
  logResponse = false,
}) {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [feedback, setFeedback] = useState(
    location.state?.message
      ? { type: "success", message: location.state.message }
      : null
  );

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await bookingStaffService.getAllBookings({
        page: 0,
        size: 50,
        status,
      });
      const normalized = normalizeBookingsResponse(response);
      const filtered = filterBookings(normalized, { status });

      if (logResponse) {
        console.log(`[${title}] GET /booking-staff/ — full response:`, response);
        console.log(`[${title}] GET /booking-staff/ — response.data:`, response.data);
        console.log(`[${title}] GET /booking-staff/ — request filters:`, {
          page: 0,
          size: 50,
          status,
        });
        console.log(`[${title}] normalized bookings:`, normalized);
        console.log(`[${title}] filtered by status (${status}):`, filtered);
      }

      setBookings(filtered);
    } catch (err) {
      if (logResponse) {
        console.error(`[${title}] GET /booking-staff/ — error:`, err);
      }
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [status, logResponse, title]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings, location.state?.refresh]);

  async function handleDelete() {
    const bookingId = getBookingId(selectedBooking);
    if (!bookingId) return;

    setDeleteLoading(true);
    setFeedback(null);
    try {
      await bookingStaffService.deleteBooking(bookingId);
      setBookings((prev) =>
        prev.filter((item) => getBookingId(item) !== bookingId)
      );
      setShowConfirmDelete(false);
      setSelectedBooking(null);
      setFeedback({ type: "success", message: "تم حذف الطلب بنجاح" });
    } catch (err) {
      setFeedback({ type: "error", message: getErrorMessage(err) });
    } finally {
      setDeleteLoading(false);
    }
  }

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

        <p className={`text-center Gray mb-0 ${styles.filterBadge}`}>
          الحالة: {getStatusLabel(status)}
        </p>

        {feedback && (
          <div className="mt-3">
            <Alert variant={feedback.type}>{feedback.message}</Alert>
          </div>
        )}

        <div className="mn-booking-grid py-4">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <BookingStaffCard
                key={getBookingId(booking)}
                booking={booking}
                actionLabel="عرض التفاصيل"
                onAction={setSelectedBooking}
              />
            ))
          ) : (
            <div className="col-12">
              <div className={`py-5 rounded-4 ${styles.borderCard}`}>
                <EmptyState title={emptyTitle} />
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedBooking && !showConfirmDelete && (
        <BookingDetailsModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          showDelete={allowDelete}
          onDelete={() => setShowConfirmDelete(true)}
        />
      )}

      {showConfirmDelete && (
        <ConfirmDeleteModal
          onConfirm={handleDelete}
          onCancel={() => setShowConfirmDelete(false)}
          loading={deleteLoading}
        />
      )}
    </div>
  );
}
