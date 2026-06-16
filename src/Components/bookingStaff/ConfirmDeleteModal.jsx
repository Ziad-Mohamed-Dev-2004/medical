import styles from "./bookingStaff.module.css";

export default function ConfirmDeleteModal({ onConfirm, onCancel, loading }) {
  return (
    <div className={styles.modalOverlay} role="presentation">
      <div
        className={`${styles.modalCard} ${styles.confirmCard}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
      >
        <h5 id="confirm-delete-title" className="Dark-Blue fw-bold mb-0">
          هل انت متأكد ؟
        </h5>

        <div className={styles.confirmActions}>
          <button
            type="button"
            className="btn btn-danger px-4"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "جاري الحذف..." : "تأكيد الحذف"}
          </button>
          <button
            type="button"
            className="btn btn-secondary px-4"
            onClick={onCancel}
            disabled={loading}
          >
            رجوع
          </button>
        </div>
      </div>
    </div>
  );
}
