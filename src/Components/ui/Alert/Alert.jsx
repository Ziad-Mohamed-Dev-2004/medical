import styles from "./Alert.module.css";

const VARIANTS = {
  error: styles.error,
  success: styles.success,
  warning: styles.warning,
  info: styles.info,
};

export default function Alert({ variant = "error", children, onClose }) {
  return (
    <div
      className={`${styles.alert} ${VARIANTS[variant] || VARIANTS.error}`}
      role="alert"
    >
      <span>{children}</span>
      {onClose && (
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="إغلاق"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
