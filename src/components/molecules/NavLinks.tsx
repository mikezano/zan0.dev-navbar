import type { NavLinkDef } from "../atoms/NavLink";
import { NavLink } from "../atoms/NavLink";
import styles from "./NavLinks.module.css";

interface NavLinksProps {
  links: NavLinkDef[];
  className?: string;
}

export function NavLinks({ links, className }: NavLinksProps) {
  const classes = className ? `${styles.links} ${className}` : styles.links;

  return (
    <ul className={classes}>
      {links.map((link) => (
        <li key={link.to}>
          <NavLink to={link.to} label={link.label} end={link.end} />
        </li>
      ))}
    </ul>
  );
}
