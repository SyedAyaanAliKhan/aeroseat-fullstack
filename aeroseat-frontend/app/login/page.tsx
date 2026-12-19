
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const formData = new URLSearchParams();

      formData.append("username", email);
      formData.append("password", password);

      const response = await api.post("/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      sessionStorage.setItem(
        "access_token",
        response.data.access_token
      );

      console.log("Login successful:", response.data);

      router.push("/boarding-pass");

    } catch (error: any) {
      console.error("Login error:", error);

      setError(
        error.response?.data?.detail || "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-visual">
        <nav className="brand">
          <span className="brand-icon">A</span>
          AERO<span>SEAT</span>
        </nav>

        <div className="visual-copy">
          <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
          <h1>Travel further.<br />Travel better.</h1>
          <p>Your next journey is only a few clicks away.</p>
        </div>

        <div className="visual-bottom">
          <span>THE WORLD IS WAITING</span>
          <span>01 — 03</span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-content">
          <div className="mobile-brand brand">
            <span className="brand-icon">A</span>
            AERO<span>SEAT</span>
          </div>

          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to AeroSeat</h2>
          <p className="auth-subtitle">
            Enter your details to continue your journey.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-label">
              <label htmlFor="password">Password</label>
            </div>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="login-error">{error}</p>}

            <button
              className="main-button"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link href="/register">Create account</Link>
          </p>

          <p className="auth-legal">
            By continuing, you agree to AeroSeat's terms and conditions.
          </p>
        </div>
      </section>
    </main>
  );
}
