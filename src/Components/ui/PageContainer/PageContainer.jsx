import styles from "./PageContainer.module.css";

export default function PageContainer({
  children,
  className = "",
  centered = false,
  noPadding = false,
}) {
  return (
    <main
      className={`${styles.page} ${centered ? styles.centered : ""} ${
        noPadding ? styles.noPadding : ""
      } ${className}`}
    >
      <div className="mn-container">{children}</div>
    </main>
  );
}
