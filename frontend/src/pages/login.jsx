
import React, { useState } from "react";
import "./login.css";
import { Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">

      {/* LEFT BRANDING SECTION */}
      <section className="login-brand">

        <h1>
          Task<span>Service</span>
        </h1>

        <p className="login-tagline">
          Your everyday services, made easier.
        </p>

        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000"
          alt="Professional service team working together"
        />

        <h2>Find help. Get things done.</h2>

        <p>
          From cleaning and cooking to beauty, repairs and
          everyday assistance, TaskService connects you with
          people who make your life easier.
        </p>

      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="login-panel">

        <div className="login-card">

          <div className="login-logo">
            <h2>
              Task<span>Service</span>
            </h2>

            <p>Welcome back!</p>

            <span>
              Log in to access your account.
            </span>
          </div>

          <form
            className="login-form"
            onSubmit={(event) => event.preventDefault()}
          >

            <label htmlFor="email">
              Email Address
            </label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="password">
              Password
            </label>

            <div className="login-password">

              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            <div className="login-options">

              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>

            </div>

            <button
              type="submit"
              className="login-button"
            >
              Log In
            </button>

          </form>

          <p className="login-register">
            Don't have an account?
            {" "}
            <a href="/register">
              Create account
            </a>
          </p>

        </div>

      </section>

    </div>
  );
}

export default Login;
