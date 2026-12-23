import type { ReactNode } from "react";
import styles from "./ui.module.css";

type CardProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

export function Card({ children, href, className }: CardProps) {
  const cls = `${styles.card} ${className ?? ""}`.trim();
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <div className={cls}>
      {children}
    </div>
  );
}
