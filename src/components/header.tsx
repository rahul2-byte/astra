import Link from "next/link";
import { navItems, site } from "@/content/site";
import { HeaderNav } from "@/components/header-nav";
import { MobileMenu } from "@/components/mobile-menu";
import styles from "./home/home.module.css";

/** Full-bleed sticky bar (solid, hairline border); its content aligns to the page container. */
export function Header() {
  return (
    <header className={styles.siteHeader} data-bg-quiet>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand}>
          {site.name.toLowerCase()}
        </Link>
        <HeaderNav items={navItems} />
        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
