// src/pages/Login/Login.jsx

import { useState } from "react";
import styles from "./Login.module.css";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {

      const apiBase = import.meta.env.VITE_API_BASE_URL || "";
      const response = await axios.post(`${apiBase}/api/v1/auth/login`, {
        username: email,
        password: password
      });

      const token = response.data.accessToken;

      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", response.data.refreshToken);
      localStorage.setItem("teyaUser", JSON.stringify(response.data.user));

      window.location.assign("/");

    } catch (error) {
      setError(error.response?.data?.message || "Could not sign in. Check your username and password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="login-shell teyaLogin">
      <div className="login-brand"><div className="brand"><div className="brand-mark">T</div><div><p>Teya Towers</p><span>Living, elevated</span></div></div></div>
      <section className="login-content">
        <h1>Welcome back</h1>
        <p>Sign in to access your Teya Towers account.</p>
        <form onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="username">Username or email</label>
          <input className="text-field" id="username" type="text" autoComplete="username" placeholder="Enter your username or email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label className="field-label" htmlFor="password">Password</label>
          <div className="password-field">
            <input className="text-field" id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button className="password-visibility" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
          </div>
          {error && <p className={styles.teyaError} role="alert">{error}</p>}
          <button className="primary full" type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</button>
        </form>
        <small className="login-help">Secure access for Teya Towers residents. Contact your property administrator if you need help signing in.</small>
      </section>
    </main>
  );
}

export default Login;
