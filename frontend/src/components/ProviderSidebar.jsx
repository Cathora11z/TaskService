
import React from "react";
import { NavLink, Link } from "react-router-dom";
import "./ProviderSidebar.css";

function ProviderSidebar() {
  return (
    <aside className="provider-sidebar">

      <div className="provider-logo">
        <h2>Task<span>Service</span></h2>
      </div>

      <div className="provider-sidebar-profile">
        <div className="provider-avatar">P</div>
        <div>
          <h3>Service Provider</h3>
          <p>Professional Account</p>
        </div>
      </div>

      <nav className="provider-nav">

        <NavLink
          to="/provider-dashboard"
          end
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>⌂</span> Dashboard
        </NavLink>

        <Link to="/provider-dashboard#profile">
          <span>♙</span> My Profile
        </Link>

        <NavLink
          to="/my-services"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>▤</span> My Services
        </NavLink>

        <NavLink
          to="/provider-bookings"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>▤</span> Bookings
        </NavLink>

        <NavLink
          to="/provider-reviews"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>★</span> Ratings & Reviews
        </NavLink>

        <NavLink
          to="/provider-portfolio"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>▧</span> My Portfolio
        </NavLink>

        <NavLink
          to="/provider-settings"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>⚙</span> Settings
        </NavLink>

      </nav>

      <div className="provider-sidebar-bottom">
        <Link to="/login">
          <span>↪</span> Logout
        </Link>
      </div>

    </aside>
  );
}

export default ProviderSidebar;