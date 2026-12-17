import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [accountType, setAccountType] = useState("customer");

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name: formData.full_name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            role: accountType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setMessage("Registration successful! You can now log in.");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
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
              name="full_name"
              placeholder="Enter your full name"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="registerEmail">Email Address</label>
            <input
              type="email"
              id="registerEmail"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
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
                name="password"
                placeholder="Create a password"
                minLength="8"
                value={formData.password}
                onChange={handleChange}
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
                name="confirmPassword"
                placeholder="Enter your password again"
                minLength="8"
                value={formData.confirmPassword}
                onChange={handleChange}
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

          {message && (
            <p role="alert" className="register-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create My Account"}
            {!loading && <span>→</span>}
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
