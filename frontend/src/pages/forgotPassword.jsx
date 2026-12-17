import React from "react";
import { Link } from "react-router-dom";
import "./forgotPassword.css";

function ForgotPassword() {
  const handleReset = (event) => {
    event.preventDefault();
    alert("Password recovery will be connected to the backend soon.");
  };

  return (
    <main className="forgot-page">

      <div className="forgot-shape forgot-shape-one"></div>
      <div className="forgot-shape forgot-shape-two"></div>

      <div className="forgot-card">

        <Link to="/" className="forgot-logo">
          Task<span>Service</span>
        </Link>

        <div className="forgot-icon">🔐</div>

        <span className="forgot-label">ACCOUNT RECOVERY</span>

        <h1>Forgot your password?</h1>

        <p className="forgot-description">
          Don't worry! It happens. Enter the email address
          associated with your account and we'll help you
          reset your password.
        </p>

        <form className="forgot-form" onSubmit={handleReset}>

          <label htmlFor="recoveryEmail">Email Address</label>

          <input
            type="email"
            id="recoveryEmail"
            placeholder="Enter your registered email"
            required
          />

          <button type="submit">
            Send Reset Instructions →
          </button>

        </form>

        <Link to="/login" className="forgot-back">
          ← Back to Login
        </Link>

      </div>

      <p className="forgot-footer">
        TaskService — Making everyday life easier.
      </p>

    </main>
  );
}

export default ForgotPassword;