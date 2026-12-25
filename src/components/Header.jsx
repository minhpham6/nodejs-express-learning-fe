import { Link, NavLink } from "react-router";
import { useAuth } from "../AuthContext.js";
import styles from "./Header.module.css";

export default function Header() {
  const { user, logout, expired } = useAuth();
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        <Link to="/" aria-label="Social Network" className={styles.brand}>
          <img src="/favicon.svg" width="36" height="36" alt="" />
          <span>Social Network</span>
        </Link>
        <NavLink className={styles.feed} to="/">
          Feed
        </NavLink>
        {user ? (
          <>
            <span className={styles.account}>
              <span aria-hidden="true" className={styles.avatar}>
                {Array.from(user.name)[0].toUpperCase()}
              </span>
              <span title={user.name}>{user.name}</span>
            </span>
            <button className={styles.logout} onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={styles.feed}>
              Login
            </NavLink>
            <Link to="/signup" className="primary">
              Sign Up
            </Link>
          </>
        )}
      </nav>
      {expired && (
        <p className={styles.notice} role="status">
          Your session has expired. <Link to="/login">Log in again</Link>
        </p>
      )}
    </header>
  );
}
