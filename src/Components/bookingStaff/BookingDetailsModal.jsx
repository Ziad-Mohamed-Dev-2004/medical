import {
  formatBookingDate,
  getPatientNameLabel,
  getServiceTypeLabel,
} from "@/utils/bookingStaff";
import styles from "./bookingStaff.module.css";

export default function BookingDetailsModal({
  booking,
  onClose,
  showDelete,
  onDelete,
}) {
  if (!booking) return null;

  const patientLabel = getPatientNameLabel(booking.serviceType);

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="presentation">
      <div
        className={`${styles.modalCard} ${styles.modalCardLarge}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-details-title"
      >
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="إغلاق"
        >
          ×
        </button>

        <h5 id="booking-details-title" className={styles.modalTitle}>
          بيانات الطلب
        </h5>

        {booking.createdAt && (
          <p className={styles.timestamp}>{formatBookingDate(booking.createdAt)}</p>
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
          <span className={styles.fieldValue}>{booking.medicalCondition || "—"}</span>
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

        {showDelete && (
          <div className="d-flex justify-content-start mt-4">
            <button
              type="button"
              className={`btn btn-danger ${styles.deleteBtn}`}
              onClick={onDelete}
            >
              حذف الطلب
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
