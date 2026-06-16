import styles from "./EmptyState.module.css";

export default function EmptyState({
  icon = "fa-circle-exclamation",
  title = "لا توجد بيانات",
  description,
  action,
}) {
  return (
    <div className={styles.empty} role="status">
      <i
        className={`fa-solid ${icon} ${styles.icon}`}
        aria-hidden="true"
      />
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
