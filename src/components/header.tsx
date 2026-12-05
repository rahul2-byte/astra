import Link from "next/link";
import { navItems, site } from "@/content/site";
import { MobileMenu } from "@/components/mobile-menu";

export function Header() {
  return (
    <header className="site-header" data-hero-safe>
      <Link href="/" className="brand ul">{site.name.toLowerCase()}</Link>
      <nav className="main-nav" aria-label="Main navigation">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="ul"><span className="num" aria-hidden="true">{item.number}.</span>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <MobileMenu items={navItems} />
    </header>
  );
}
