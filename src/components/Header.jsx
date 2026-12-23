import { NavLink } from "react-router";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        <span className={styles.brand}>
          <img src="/favicon.svg" width="36" height="36" alt="" />
          Social Network
        </span>
        <NavLink to="/" className={styles.feed}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 10 12 3l9 7v10H15v-7H9v7H3Z" />
          </svg>
          Feed
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
