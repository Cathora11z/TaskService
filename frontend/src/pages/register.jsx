import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [accountType, setAccountType] = useState("customer");

  const handleRegister = (event) => {
    event.preventDefault();
    alert("Registration will be connected to the backend soon.");
  };

  return (
    <main className="register-page">

      <div className="register-shape register-shape-one"></div>
      <div className="register-shape register-shape-two"></div>
      <div className="register-shape register-shape-three"></div>

      <div className="register-card">

        <Link to="/" className="register-logo">
          Task<span>Service</span>
        </Link>

        <div className="register-heading">
          <span className="register-label">JOIN OUR COMMUNITY</span>
          <h1>Create your account</h1>
          <p>
            Get started today. Connect with the right people
            and make everyday life easier.
          </p>
        </div>

        <form className="register-form" onSubmit={handleRegister}>

          <div className="register-field">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="registerEmail">Email Address</label>
            <input
              type="email"
              id="registerEmail"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="register-account">
            <label className="register-account-label">
              Choose your account type
            </label>

            <div className="register-account-options">

              <button
                type="button"
                className={`register-choice ${
                  accountType === "customer" ? "selected" : ""
                }`}
                onClick={() => setAccountType("customer")}
              >
                <span className="register-choice-icon">⌕</span>
                <strong>Customer</strong>
                <small>Find and book services</small>
                <span className="register-radio"></span>
              </button>

              <button
                type="button"
                className={`register-choice ${
                  accountType === "provider" ? "selected" : ""
                }`}
                onClick={() => setAccountType("provider")}
              >
                <span className="register-choice-icon">✦</span>
                <strong>Service Provider</strong>
                <small>Offer your services</small>
                <span className="register-radio"></span>
              </button>

            </div>
          </div>

          <div className="register-field">
            <label htmlFor="registerPassword">Password</label>

            <div className="register-password">
              <input
                type={showPassword ? "text" : "password"}
                id="registerPassword"
                placeholder="Create a password"
                minLength="8"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <small className="register-hint">
              Use at least 8 characters.
            </small>
          </div>

          <div className="register-field">
            <label htmlFor="confirmPassword">Confirm Password</label>

            <div className="register-password">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                placeholder="Enter your password again"
                minLength="8"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <label className="register-terms">
            <input type="checkbox" required />
            <span>
              I agree to the <a href="/terms">Terms and Conditions</a>
              {" "}and <a href="/privacy">Privacy Policy</a>.
            </span>
          </label>

          <button type="submit" className="register-submit">
            Create My Account <span>→</span>
          </button>

        </form>

        <p className="register-login">
          Already have an account?
          {" "}
          <Link to="/login">Log in</Link>
        </p>

      </div>

      <p className="register-footer">
        TaskService — Making everyday life easier.
      </p>

    </main>
  );
}

export default Register;