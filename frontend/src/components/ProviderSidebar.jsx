
import React from "react";
import { NavLink } from "react-router-dom";
import "./ProviderSidebar.css";

function ProviderSidebar() {
  // Get logged-in provider details
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  const savedProfile = JSON.parse(
    localStorage.getItem("providerProfile") || "null"
  );

  const provider = {
    ...savedUser,
    ...savedProfile
  };

  const providerName =
    provider?.full_name ||
    provider?.fullName ||
    provider?.name ||
    "Service Provider";

  const providerInitial = providerName.charAt(0).toUpperCase();

  const profileImage =
    provider?.profile_image ||
    provider?.profileImage ||
    provider?.profile_picture ||
    provider?.image_url ||
    provider?.avatar ||
    provider?.photo;

  return (
    <aside className="provider-sidebar">

      <div className="provider-logo">
        <h2>Task<span>Service</span></h2>
      </div>

      <div className="provider-sidebar-profile">

        {profileImage ? (
          <img
            src={profileImage}
            alt={providerName}
            className="provider-avatar"
          />
        ) : (
          <div className="provider-avatar">
            {providerInitial}
          </div>
        )}

        <div>
          <h3>{providerName}</h3>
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

        <NavLink
          to="/provider-profile"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>♙</span> My Profile
        </NavLink>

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
          to="/provider-messages"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>✉</span> Messages
        </NavLink>

        <NavLink
          to="/provider-settings"
          className={({ isActive }) => isActive ? "active" : ""}
        >
          <span>⚙</span> Settings
        </NavLink>

      </nav>

    </aside>
  );
}

export default ProviderSidebar;
