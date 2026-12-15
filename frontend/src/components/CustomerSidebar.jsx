import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./CustomerSidebar.css";

function CustomerSidebar() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null") || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(
          JSON.parse(localStorage.getItem("user") || "null") || {}
        );
      } catch {
        setUser({});
      }
    };

    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("userUpdated", updateUser);
    };
  }, []);

  const customerName = user.full_name || "Customer";
  const initial = customerName.trim().charAt(0).toUpperCase() || "C";

  return (
    <aside className="customer-sidebar">

      {/* LOGO */}
      <div className="customer-sidebar-logo">
        <h2>
          Task<span>Service</span>
        </h2>
      </div>

      {/* CUSTOMER ACCOUNT */}
      <div className="customer-sidebar-profile">
        <div className="customer-profile-avatar">
          {initial}
        </div>

        <div>
          <h3>Customer</h3>
          <p>Professional Account</p>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="customer-sidebar-nav">

        <NavLink to="/customer-dashboard">
          <span>▦</span>
          Dashboard
        </NavLink>

        <NavLink
  to="/customer-explore-services"
  className={({ isActive }) =>
    isActive
      ? "customer-sidebar-link active"
      : "customer-sidebar-link"
  }
>
  <span>⌕</span>
  Explore Services
</NavLink>

        <NavLink to="/customer-bookings">
          <span>▣</span>
          My Bookings
        </NavLink>

        <NavLink to="/saved-providers">
          <span>♡</span>
          Saved Providers
        </NavLink>

        <NavLink to="/customer-messages">
          <span>✉</span>
          Messages
        </NavLink>

        <NavLink to="/customer-profile">
          <span>◉</span>
          My Profile
        </NavLink>

        <NavLink to="/customer-settings">
          <span>⚙</span>
          Settings
        </NavLink>

      </nav>

    </aside>
  );
}

export default CustomerSidebar;