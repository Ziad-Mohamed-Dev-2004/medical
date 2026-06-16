import { Link } from "react-router-dom";
import {
  getPatientNameLabel,
  getServiceTypeLabel,
} from "@/utils/bookingStaff";
import styles from "./bookingStaff.module.css";

const clampStyle = { className: `primary-Blue m-0 fw-bold ${styles.cardText}` };

export default function BookingStaffCard({ booking, actionLabel, actionTo, onAction }) {
  const patientLabel = getPatientNameLabel(booking.serviceType);

  return (
    <div className={`py-4 px-3 rounded-4 ${styles.borderCard} d-flex flex-column align-items-center gap-2 h-100`}>
      <h5 className="Gray fw-bold mb-0">بيانات الطلب</h5>

      <p {...clampStyle}>
        {patientLabel} : {booking.patientName || "—"}
      </p>
      <p {...clampStyle}>رقم التليفون : {booking.phone || "—"}</p>
      <p {...clampStyle}>الحالة : {booking.medicalCondition || "—"}</p>
      <p {...clampStyle}>
        نوع الخدمة : {getServiceTypeLabel(booking.serviceType)}
      </p>

      {actionTo ? (
        <Link
          to={actionTo}
          state={{ booking }}
          className={`btn btn-Blue mt-2 ${styles.detailsBtn}`}
        >
          {actionLabel}
        </Link>
      ) : (
        <button
          type="button"
          className={`btn btn-Blue mt-2 ${styles.detailsBtn}`}
          onClick={() => onAction?.(booking)}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
