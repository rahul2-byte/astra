import styles from "./ui.module.css";

export type KeyValueRow = {
  label: string;
  value: string;
  href?: string;
};

export function KeyValueList({ rows }: { rows: KeyValueRow[] }) {
  return (
    <div className={styles.kvList}>
      {rows.map((row) => {
        const inner = (
          <>
            <span className={styles.kvLabel}>{row.label}</span>
            <span className={styles.kvValue}>
              <span>{row.value}</span>
              {row.href ? <span className={styles.kvArrow} aria-hidden="true">→</span> : null}
            </span>
          </>
        );
        return row.href ? (
          <a key={row.label} href={row.href} className={styles.kvRow}>
            {inner}
          </a>
        ) : (
          <div key={row.label} className={styles.kvRow}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
