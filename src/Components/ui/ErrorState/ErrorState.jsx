import styles from "./ErrorState.module.css";

export default function ErrorState({
  title = "حدث خطأ",
  message,
  onRetry,
  retryLabel = "إعادة المحاولة",
}) {
  return (
    <div className={styles.error} role="alert">
      <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
      {onRetry && (
        <button
          type="button"
          className="btn btn-Blue mn-focus-ring"
          onClick={onRetry}
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}
