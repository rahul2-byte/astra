import Link from "next/link";
import { navItems, site } from "@/content/site";
import { HeaderNav } from "@/components/header-nav";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/pixel/theme-toggle";
import styles from "./home/home.module.css";

/** Full-bleed sticky bar (solid, hairline border); its content aligns to the page container. */
export function Header() {
  return (
    <header className={styles.siteHeader} data-bg-quiet>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand}>
          {site.name.toLowerCase()}
        </Link>
        <div className={styles.headerEnd}>
          <HeaderNav items={navItems} />
          <ThemeToggle />
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
