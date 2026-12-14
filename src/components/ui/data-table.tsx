import styles from "./ui.module.css";

export type DataTableCell = string | { text: string; accent?: boolean };

type DataTableProps = {
  columns: string[];
  rows: DataTableCell[][];
  caption?: string;
};

export function DataTable({ columns, rows, caption }: DataTableProps) {
  return (
    <div className={styles.tableWrap}>
      {/* The caption sits outside the <table> on purpose: a <caption> is as wide as
          the table, so on a phone the scroll container would clip its line. As a
          block of the scroll wrap it wraps at the visible width instead. */}
      {caption ? <p className={styles.tableCaption}>{caption}</p> : null}
      <table className={styles.table} aria-label={caption}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => {
                const { text, accent } = typeof cell === "string" ? { text: cell, accent: false } : cell;
                return (
                  <td key={j} className={accent ? styles.cellAccent : undefined}>
                    {text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
