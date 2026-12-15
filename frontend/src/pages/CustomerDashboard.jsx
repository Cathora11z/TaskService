import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user") || "null") || {};
  });

  useEffect(() => {
    const updateUser = () => {
      const savedUser = JSON.parse(
        localStorage.getItem("user") || "null"
      ) || {};

      setUser(savedUser);
    };

    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("userUpdated", updateUser);
    };
  }, []);

  const customerName = user.full_name || "Customer";
  const firstName = customerName.trim().split(" ")[0];
  const initial = customerName.trim().charAt(0).toUpperCase();

  const customerLocation = [
    user.address,
    user.city,
    user.state
  ].filter(Boolean).join(", ");

  const profileImage = user.profile_image || user.profileImage || "";

  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-main">

        <header className="customer-topbar">
          <div>
            <h1>Customer Dashboard</h1>
            <p>Manage your services and bookings in one place.</p>
          </div>

          <div className="customer-top-actions">
            <div className="customer-user">
              <div className="customer-user-avatar">
                {profileImage ? (
                  <img src={profileImage} alt={customerName} />
                ) : (
                  initial
                )}
              </div>

              <span>{customerName}</span>
            </div>
          </div>
        </header>

        <section className="customer-welcome">
          <div>
            <span>WELCOME BACK, {firstName.toUpperCase()}!</span>

            <h2>Find the right help for your everyday needs.</h2>

            <p>
              Discover trusted professionals, book services and keep track
              of your appointments.
            </p>

            <Link to="/explore-services" className="customer-explore-button">
              Explore Services
            </Link>
          </div>

          <div className="customer-welcome-icon">✦</div>
        </section>

        {/* CUSTOMER IDENTITY CARD */}
        <section className="customer-identity-card">

          <div className="customer-identity-image">
            {profileImage ? (
              <img src={profileImage} alt={customerName} />
            ) : (
              <span>{initial}</span>
            )}
          </div>

          <div className="customer-identity-information">
            <span className="customer-identity-label">
              YOUR CUSTOMER PROFILE
            </span>

            <h2>{customerName}</h2>

            <p>
              <span>📍</span>{" "}
              {customerLocation || "Location not provided"}
            </p>
          </div>

          <span className="customer-identity-badge">
            Customer
          </span>

          <Link
            to="/customer-profile"
            className="customer-identity-edit"
          >
            View Profile
          </Link>

        </section>

        <section className="customer-section">
          <div className="customer-section-heading">
            <div>
              <h2>Explore Services</h2>
              <p>What service do you need today?</p>
            </div>

            <Link to="/explore-services">View all</Link>
          </div>

          <div className="customer-categories">

            <Link to="/explore-services" className="customer-category">
              <span>🧹</span>
              <h3>Cleaning</h3>
              <p>Home and office cleaning</p>
            </Link>

            <Link to="/explore-services" className="customer-category">
              <span>💇</span>
              <h3>Hair & Beauty</h3>
              <p>Personal care services</p>
            </Link>

            <Link to="/explore-services" className="customer-category">
              <span>🚗</span>
              <h3>Driving</h3>
              <p>Reliable transport services</p>
            </Link>

            <Link to="/explore-services" className="customer-category">
              <span>🔧</span>
              <h3>Repairs</h3>
              <p>Plumbing and electrical work</p>
            </Link>

            <Link to="/explore-services" className="customer-category">
              <span>🍲</span>
              <h3>Cooking</h3>
              <p>Chefs and catering services</p>
            </Link>

            <Link to="/explore-services" className="customer-category">
              <span>👶</span>
              <h3>Childcare</h3>
              <p>Trusted childcare support</p>
            </Link>

          </div>
        </section>

        <section className="customer-section">
          <div className="customer-section-heading">
            <div>
              <h2>Find Professional Service Providers</h2>
              <p>
                Discover professionals available to help with your everyday
                needs.
              </p>
            </div>
          </div>

          <div className="customer-recommendation">
            <div className="customer-recommendation-icon">✦</div>

            <div>
              <h3>Trusted professionals, all in one place.</h3>

              <p>
                Explore professional profiles, view their locations and
                experience, and choose the right service provider.
              </p>
            </div>

            <Link to="/explore-services" className="customer-find-button">
              Find a Provider
            </Link>
          </div>
        </section>

        <footer className="customer-footer">
          <p>© 2026 TaskService. Making everyday life easier.</p>
        </footer>

      </main>
    </div>
  );
}

export default CustomerDashboard;