import styles from "./LoadingSpinner.module.css";

export default function LoadingSpinner({
  size = "md",
  label = "جاري التحميل...",
  fullPage = false,
}) {
  const content = (
    <div
      className={`${styles.spinner} ${styles[size]}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <span className={styles.ring} />
      <span className="mn-visually-hidden">{label}</span>
    </div>
  );

  if (fullPage) {
    return (
      <div className={styles.fullPage} aria-busy="true">
        {content}
      </div>
    );
  }

  return content;
}
