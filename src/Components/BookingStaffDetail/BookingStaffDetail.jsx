import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { bookingStaffService } from "@/services/api/bookingStaff.service";
import { getErrorMessage } from "@/services/api/client";
import {
  BOOKING_STATUS,
  formatBookingDate,
  getBookingId,
  getPatientNameLabel,
  getServiceTypeLabel,
  normalizeBookingsResponse,
} from "@/utils/bookingStaff";
import { ROUTES } from "@/utils/constants";
import LoadingSpinner from "@/components/ui/LoadingSpinner/LoadingSpinner";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import Alert from "@/components/ui/Alert/Alert";
import styles from "@/Components/bookingStaff/bookingStaff.module.css";

export default function BookingStaffDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(location.state?.booking ?? null);
  const [loading, setLoading] = useState(!location.state?.booking);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (booking) return;

    async function loadBooking() {
      setLoading(true);
      setError(null);
      try {
        const response = await bookingStaffService.getAllBookings({
          page: 0,
          size: 100,
          status: BOOKING_STATUS.PENDING,
        });
        const list = normalizeBookingsResponse(response);
        const found = list.find((item) => getBookingId(item) === id);
        if (found) {
          setBooking(found);
        } else {
          setError("لم يتم العثور على الطلب");
        }
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadBooking();
  }, [booking, id]);

  async function handleStatusUpdate(status) {
    const bookingId = getBookingId(booking) ?? id;
    setActionLoading(true);
    setFeedback(null);
    try {
      await bookingStaffService.updateBooking(bookingId, booking, status);

      const isAccepted = status === BOOKING_STATUS.ACCEPTED;
      const destination = isAccepted
        ? ROUTES.ACCEPTED_BOOKINGS
        : ROUTES.REJECTED_BOOKINGS;

      navigate(destination, {
        replace: true,
        state: {
          refresh: Date.now(),
          message: isAccepted ? "تم قبول الطلب بنجاح" : "تم رفض الطلب بنجاح",
        },
      });
    } catch (err) {
      console.log("FULL ERROR =>", JSON.stringify(err.response?.data, null, 2));
      const serverDetails = err?.response?.data;
      const detailsStr = serverDetails ? JSON.stringify(serverDetails) : "";
      setFeedback({ 
        type: "error", 
        message: `${getErrorMessage(err)} ${detailsStr}` 
      });
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error) {
    return (
      <div className={`container py-5 ${styles.content}`}>
        <ErrorState message={error} />
      </div>
    );
  }

  const patientLabel = getPatientNameLabel(booking.serviceType);
  const pageTitle =
    booking.serviceType === "newborn_care" ? "حضانات أطفال" : "عناية مركزة";

  return (
    <div className={`bg-white ${styles.bookingPage}`}>
      <div className={`container ${styles.content}`}>
        <h2 className={`mn-heading ${styles.pageTitle}`}>{pageTitle}</h2>

        {feedback && (
          <div className="mb-3">
            <Alert variant={feedback.type}>{feedback.message}</Alert>
          </div>
        )}

        <div className={styles.detailCard}>
          <h5 className={`Gray fw-bold text-center mb-2`}>بيانات الطلب</h5>
          {booking.createdAt && (
            <p className={styles.timestamp}>
              {formatBookingDate(booking.createdAt)}
            </p>
          )}

          <div className={styles.fieldRow}>
            <span>{patientLabel} :</span>
            <span className={styles.fieldValue}>{booking.patientName || "—"}</span>
          </div>
          <div className={styles.fieldRow}>
            <span>رقم التليفون :</span>
            <span className={styles.fieldValue} dir="ltr">
              {booking.phone || "—"}
            </span>
          </div>
          <div className={styles.fieldRow}>
            <span>الحالة :</span>
            <span className={styles.fieldValue}>
              {booking.medicalCondition || "—"}
            </span>
          </div>
          {booking.address && (
            <div className={styles.fieldRow}>
              <span>العنوان :</span>
              <span className={styles.fieldValue}>{booking.address}</span>
            </div>
          )}
          <div className={styles.fieldRow}>
            <span>نوع الخدمة :</span>
            <span className={styles.fieldValue}>
              {getServiceTypeLabel(booking.serviceType)}
            </span>
          </div>

          <div className={styles.detailActions}>
            <button
              type="button"
              className={`btn btn-Green ${styles.actionBtn}`}
              disabled={actionLoading}
              onClick={() => handleStatusUpdate(BOOKING_STATUS.ACCEPTED)}
            >
              {actionLoading ? "جاري المعالجة..." : "قبول الطلب"}
            </button>
            <button
              type="button"
              className={`btn btn-secondary ${styles.actionBtn}`}
              disabled={actionLoading}
              onClick={() => handleStatusUpdate(BOOKING_STATUS.REJECTED)}
            >
              رفض
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
