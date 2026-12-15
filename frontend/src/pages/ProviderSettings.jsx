
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderSettings.css";

function ProviderSettings() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState({
    bookings: true,
    reviews: true,
    updates: false,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const handleNotification = (name) => {
    setNotifications({
      ...notifications,
      [name]: !notifications[name],
    });
  };

  const handlePasswordChange = (event) => {
    setPasswords({
      ...passwords,
      [event.target.name]: event.target.value,
    });
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (passwords.new !== passwords.confirm) {
      alert("Your new passwords do not match.");
      return;
    }

    if (passwords.new.length < 8) {
      alert("Your new password must contain at least 8 characters.");
      return;
    }

    alert("Password form validated. Password changes will be connected to the backend later.");

    setPasswords({
      current: "",
      new: "",
      confirm: "",
    });
  };

  const saveNotifications = () => {
    alert("Notification preferences saved for this session.");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log out of your provider account?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");

    navigate("/login", { replace: true });
  };

  return (
    <div className="provider-settings-layout">
      <ProviderSidebar />

      <main className="provider-settings-main">
        <header className="provider-settings-header">
          <h1>Account Settings</h1>
          <p>Manage your account preferences and security.</p>
        </header>

        <section className="provider-settings-card">
          <h2>Notification Preferences</h2>
          <p className="provider-settings-description">
            Choose which notifications you would like to receive.
          </p>

          <div className="provider-setting-row">
            <div>
              <h3>Booking Notifications</h3>
              <p>Receive updates when customers book your services.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.bookings}
              onChange={() => handleNotification("bookings")}
            />
          </div>

          <div className="provider-setting-row">
            <div>
              <h3>Review Notifications</h3>
              <p>Get notified when customers leave reviews.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.reviews}
              onChange={() => handleNotification("reviews")}
            />
          </div>

          <div className="provider-setting-row">
            <div>
              <h3>Platform Updates</h3>
              <p>Receive important TaskService announcements.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.updates}
              onChange={() => handleNotification("updates")}
            />
          </div>

          <button
            className="provider-settings-save-btn"
            onClick={saveNotifications}
          >
            Save Preferences
          </button>
        </section>

        <section className="provider-settings-card">
          <h2>Change Password</h2>
          <p className="provider-settings-description">
            Keep your account secure by using a strong password.
          </p>

          <form onSubmit={handlePasswordSubmit}>
            <label>Current Password</label>
            <input
              type="password"
              name="current"
              value={passwords.current}
              onChange={handlePasswordChange}
              placeholder="Enter current password"
              required
            />

            <label>New Password</label>
            <input
              type="password"
              name="new"
              value={passwords.new}
              onChange={handlePasswordChange}
              placeholder="Enter new password"
              required
            />

            <label>Confirm New Password</label>
            <input
              type="password"
              name="confirm"
              value={passwords.confirm}
              onChange={handlePasswordChange}
              placeholder="Confirm new password"
              required
            />

            <button
              type="submit"
              className="provider-settings-save-btn"
            >
              Update Password
            </button>
          </form>
        </section>

        <section className="provider-settings-card provider-danger-zone">
          <h2>Account Information</h2>
          <p>
            Your TaskService provider account settings and personal information
            can be managed here.
          </p>
          <span>
            Account deletion will require additional confirmation and backend security.
          </span>
        </section>

        {/* Logout Section */}
        <section className="provider-settings-card provider-logout-section">
          <div>
            <h2>Logout</h2>
            <p>
              Ready to leave your provider account? Log out securely from
              TaskService.
            </p>
          </div>

          <button
            type="button"
            className="provider-logout-btn"
            onClick={handleLogout}
          >
            ↪ Logout
          </button>
        </section>

        <footer className="provider-settings-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default ProviderSettings;
