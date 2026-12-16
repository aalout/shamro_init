import styles from "./AgeMark.module.scss";

export function AgeMark({ placement = "inline" }: { placement?: "inline" | "card" }) {
  if (placement === "card") {
    return (
      <span className={styles.card} aria-label="Возрастная категория: 18+">
        18+
      </span>
    );
  }

  return (
    <p className={styles.inline}>
      <span className={styles.badge} aria-hidden="true">
        18+
      </span>
      Возрастная категория: 18+
    </p>
  );
}
