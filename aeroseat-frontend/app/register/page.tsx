
"use client";

import Link from "next/link";
import { useState } from "react";
import api from "@/lib/api";

const rows = ["A", "B", "C", "D", "E", "F"];
const occupiedSeats = ["1B", "2C", "3E", "4A", "5F", "6B"];

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seat, setSeat] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!seat) {
      alert("Please select a seat.");
      return;
    }

    try {
      const response = await api.post("/users/", {
        name,
        email,
        password,
        seat_no: seat,
      });

      console.log("Registered user:", response.data);
      alert("Registration successful!");

    } catch (error: any) {
      console.error("Registration error:", error);

      const message =
        error.response?.data?.detail || "Registration failed. Please try again.";

      alert(message);
    }
  }

  return (
    <main className="register-page">
      <header className="site-header">
        <Link href="/login" className="brand">
          <span className="brand-icon">A</span>
          AERO<span>SEAT</span>
        </Link>
        <Link href="/login" className="header-link">
          Already a member? Sign in
        </Link>
      </header>

      <section className="register-heading">
        <span className="eyebrow">YOUR NEXT ADVENTURE</span>
        <h1>Book your seat.</h1>
        <p>Create your passenger account and choose where you'd like to sit.</p>
      </section>

      <div className="booking-layout">
        <section className="booking-card passenger-card">
          <div className="section-heading">
            <div>
              <span className="step-number">01</span>
              <h2>Passenger details</h2>
            </div>
            <span className="required-note">All fields required</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="register-email">Email address</label>
            <input
              id="register-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="selected-seat-box">
              <span>Selected seat</span>
              <strong>{seat || "Choose a seat →"}</strong>
            </div>

            <button type="submit" className="main-button">
              Create account & book <span>→</span>
            </button>
          </form>
        </section>

        <section className="booking-card seat-card">
          <div className="section-heading">
            <div>
              <span className="step-number">02</span>
              <h2>Choose your seat</h2>
            </div>
            <span className="required-note">Aircraft cabin</span>
          </div>

          <div className="seat-legend">
            <span><i className="seat-dot available" /> Available</span>
            <span><i className="seat-dot occupied" /> Occupied</span>
            <span><i className="seat-dot selected" /> Selected</span>
          </div>

          <div className="cabin">
            <div className="cabin-front">
              <span>FRONT OF AIRCRAFT</span>
              <div className="cockpit-window" />
            </div>

            <div className="seat-map">
              {Array.from({ length: 10 }, (_, rowIndex) => (
                <div className="seat-row" key={rowIndex}>
                  <span className="row-number">{rowIndex + 1}</span>

                  {rows.map((letter, index) => {
                    const seatId = `${rowIndex + 1}${letter}`;
                    const isOccupied = occupiedSeats.includes(seatId);
                    const isSelected = seat === seatId;

                    return (
                      <span key={seatId} className="seat-position">
                        {index === 3 && <span className="aisle-space" />}

                        <button
                          type="button"
                          disabled={isOccupied}
                          onClick={() => setSeat(seatId)}
                          className={`air-seat ${isOccupied ? "is-occupied" : ""} ${isSelected ? "is-selected" : ""}`}
                          aria-label={`Seat ${seatId}${isOccupied ? ", occupied" : ""}`}
                        >
                          {letter}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="cabin-back">REAR OF AIRCRAFT</div>
          </div>

          <p className="seat-help">
            Select any available seat. Occupied seats cannot be selected.
          </p>
        </section>
      </div>

      <footer className="site-footer">
        <span>© 2026 AeroSeat</span>
        <span>MADE FOR BETTER JOURNEYS</span>
      </footer>
    </main>
  );
}
