import React from "react";
import { NavLink, Link } from "react-router-dom";
import "./CustomerSidebar.css";

function CustomerSidebar() {
  return (
    <aside className="customer-sidebar">
      <div className="customer-sidebar-logo">
        <h2>Task<span>Service</span></h2>
      </div>

      <div className="customer-sidebar-profile">
        <div className="customer-profile-avatar">C</div>
        <div>
          <h3>Customer</h3>
          <p>Welcome back!</p>
        </div>
      </div>

      <nav className="customer-sidebar-nav">

        <NavLink
          to="/customer-dashboard"
          end
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>⌂</span> Dashboard
        </NavLink>

        <NavLink
         to="/customer-profile"
         className={({ isActive }) => isActive ? "active" : ""}
        >
  <span>👤</span> My Profile
</NavLink>

        <NavLink to="/explore-services" 
        className={({ isActive }) => isActive ? "active" : ""}>
          <span>⌕</span> Explore Services
        </NavLink>

        <NavLink
          to="/customer-bookings"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>▣</span> My Bookings
        </NavLink>

        <NavLink to="/saved-providers">
          <span>♡</span> Saved Providers
        </NavLink>

        <NavLink to="/customer-messages">
          <span>♧</span> Messages
        </NavLink>

        <NavLink to="/customer-settings">
          <span>⚙</span> Settings
        </NavLink>

      </nav>

      <div className="customer-sidebar-bottom">
        <Link to="/login">
          <span>↪</span> Logout
        </Link>
      </div>
    </aside>
  );
}

export default CustomerSidebar;