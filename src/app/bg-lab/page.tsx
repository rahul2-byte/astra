import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LabGridSwitcher } from "@/components/bg-grid/grid-switcher";
import styles from "@/components/bg-grid/bg-grid.module.css";

export const metadata: Metadata = {
  title: "Background grid lab",
  robots: { index: false, follow: false },
};

/** A drawing board for local work; visitors to the live site get the 404 page. */
export default function BgLabPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className={styles.lab}>
      <LabGridSwitcher />
      <p className={styles.labKicker}>bg-lab</p>
      <h1 className={styles.labTitle} data-bg-quiet>Background grid lab</h1>
      <p className={styles.labBody} data-bg-quiet>
        Two interactive background designs on the same dark canvas: a hexagon grid and a non-repeating
        Penrose rhombus tiling (the site default, built with the pentagrid method). Move the pointer to light the cells under the lens, click or tap to send
        a ripple, and wait four seconds to watch the idle lens wander. Use the control at the bottom
        left to switch variants; the choice is kept in local storage and can be forced with ?grid=hex or
        ?grid=penrose. This paragraph is a quiet zone (data-bg-quiet), so the pattern fades out behind it.
      </p>
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 520,
          margin: "40px 0",
          padding: 28,
          background: "rgb(20 21 24 / 0.62)",
          backdropFilter: "blur(16px) saturate(140%)",
          WebkitBackdropFilter: "blur(16px) saturate(140%)",
          border: "1px solid rgb(255 255 255 / 0.08)",
          borderRadius: 14,
          color: "#e8e8ec",
        }}
      >
        <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 600 }}>Frosted glass card</h2>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#b4b5bc" }}>
          Text sits on a blurred, tinted panel, so the tiling stays crisp between cards and
          softly diffused behind them while the copy remains easy to read.
        </p>
      </section>
    </main>
  );
}
