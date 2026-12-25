import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { api } from "../api.js";
import { useAuth } from "../AuthContext.js";
import styles from "./AuthPage.module.css";

export default function AuthPage({ signup = false }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const action = signup ? "Sign Up" : "Login";

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const name = fields.get("name")?.trim();
    const email = fields.get("email").trim();
    const password = fields.get("password");
    if (signup) {
      if (Array.from(name).length < 2 || Array.from(name).length > 50)
        return setError("Name must be 2 to 50 characters.");
      if (Array.from(password).length < 8 || Array.from(password).length > 128)
        return setError("Password must be 8 to 128 characters.");
      if (password !== fields.get("confirm"))
        return setError("Passwords do not match.");
    }
    setError("");
    setBusy(true);
    try {
      if (signup) {
        await api("/auth/signup", {
          method: "POST",
          body: { name, email, password },
        });
        navigate("/login", { replace: true, state: { registered: true } });
      } else {
        await login({ email, password });
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={`card ${styles.panel}`}>
        <h1>{signup ? "Create your account" : "Welcome back"}</h1>
        <p>
          {signup
            ? "Join the community and share your first post."
            : "Log in to share posts and manage your photos."}
        </p>
        {!signup && location.state?.registered && !error && (
          <p className={styles.success} role="status">
            Account created. Log in to continue.
          </p>
        )}
        <form onSubmit={submit} aria-busy={busy}>
          {signup && (
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                required
                minLength={2}
                disabled={busy}
              />
            </label>
          )}
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={busy}
            />
          </label>
          <div className={styles.passwordField}>
            <label htmlFor="password">Password</label>
            <span className={styles.secret}>
              <input
                id="password"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete={signup ? "new-password" : "current-password"}
                required
                minLength={signup ? 8 : undefined}
                disabled={busy}
              />
              <button
                type="button"
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible(!visible)}
              >
                {visible ? "Hide" : "Show"}
              </button>
            </span>
            {signup && <small>Use 8 to 128 characters.</small>}
          </div>
          {signup && (
            <label>
              Confirm Password
              <input
                name="confirm"
                type="password"
                required
                autoComplete="new-password"
                disabled={busy}
              />
            </label>
          )}
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="primary" disabled={busy}>
            {busy ? (signup ? "Creating account..." : "Logging in...") : action}
          </button>
        </form>
        <footer>
          {signup ? "Already have an account?" : "New here?"}{" "}
          <Link to={signup ? "/login" : "/signup"}>
            {signup ? "Login" : "Sign Up"}
          </Link>
        </footer>
      </section>
    </main>
  );
}
