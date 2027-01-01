import type { NavLinkDef } from "../atoms/NavLink";
import { NavBrand } from "../molecules/NavBrand";
import { NavLinks } from "../molecules/NavLinks";
import styles from "./Navbar.module.css";

export interface NavbarProps {
  title?: string;
  logoSrc?: string;
  links: NavLinkDef[];
}

export function Navbar({ title = "My App", logoSrc, links }: NavbarProps) {
  return (
    <nav className={styles.navbar} aria-label="site navigation">
      <div className={styles.menu}>
        <NavBrand title={title} logoSrc={logoSrc} />
        <NavLinks links={links} className={styles.popupLinks} />
      </div>
    </nav>
  );
}
