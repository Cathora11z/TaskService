import React, { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Login response is missing account details.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setMessage("Login successful!");

      // ROLE-BASED DASHBOARD REDIRECTION

      if (data.user.role === "admin") {
        navigate("/admin-dashboard");
      } else if (data.user.role === "provider") {
        navigate("/provider-dashboard");
      } else {
        navigate("/customer-dashboard");
      }

    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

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
            onSubmit={handleLogin}
          >

            <label htmlFor="email">
              Email Address
            </label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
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
                value={password}
                onChange={(event) => setPassword(event.target.value)}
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

            {message && (
              <p role="alert" className="login-message">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log In"}
            </button>

          </form>

          <p className="login-register">
            Don't have an account?
            {" "}
            <Link to="/register">
              Create account
            </Link>
          </p>

        </div>

      </section>

    </div>
  );
}

export default Login;