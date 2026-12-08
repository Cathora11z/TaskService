import React, { useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerSettings.css";

function CustomerSettings() {
  const [notifications, setNotifications] = useState({
    bookingUpdates: true,
    emailNotifications: true,
    promotionalMessages: false,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleNotificationChange = (event) => {
    const { name, checked } = event.target;

    setNotifications((current) => ({
      ...current,
      [name]: checked,
    }));
  };

  const handlePasswordChange = (event) => {
    setPasswords({
      ...passwords,
      [event.target.name]: event.target.value,
    });
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("Your new passwords do not match.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      alert("Your new password must contain at least 8 characters.");
      return;
    }

    alert("Password form submitted. Password updating will be connected to the backend later.");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleAccountDeactivation = () => {
    const confirmed = window.confirm(
      "Are you sure you want to request account deactivation?"
    );

    if (confirmed) {
      alert("Account deactivation will be connected to the backend later.");
    }
  };

  return (
    <div className="customer-settings-layout">
      <CustomerSidebar />

      <main className="customer-settings-main">
        <header className="customer-settings-header">
          <div>
            <h1>Account Settings</h1>
            <p>Manage your account preferences and security.</p>
          </div>
        </header>

        {/* NOTIFICATION SETTINGS */}

        <section className="customer-settings-card">
          <div className="customer-settings-section-heading">
            <h2>Notification Preferences</h2>
            <p>Choose how you would like to receive updates.</p>
          </div>

          <div className="customer-settings-options">
            <div className="customer-settings-option">
              <div>
                <h3>Booking Updates</h3>
                <p>Receive updates about your service bookings.</p>
              </div>

              <input
                type="checkbox"
                name="bookingUpdates"
                checked={notifications.bookingUpdates}
                onChange={handleNotificationChange}
              />
            </div>

            <div className="customer-settings-option">
              <div>
                <h3>Email Notifications</h3>
                <p>Receive important account updates through email.</p>
              </div>

              <input
                type="checkbox"
                name="emailNotifications"
                checked={notifications.emailNotifications}
                onChange={handleNotificationChange}
              />
            </div>

            <div className="customer-settings-option">
              <div>
                <h3>Promotional Messages</h3>
                <p>Receive news, offers and special announcements.</p>
              </div>

              <input
                type="checkbox"
                name="promotionalMessages"
                checked={notifications.promotionalMessages}
                onChange={handleNotificationChange}
              />
            </div>
          </div>
        </section>

        {/* PASSWORD SETTINGS */}

        <section className="customer-settings-card">
          <div className="customer-settings-section-heading">
            <h2>Change Password</h2>
            <p>Keep your account secure with a strong password.</p>
          </div>

          <form
            className="customer-password-form"
            onSubmit={handlePasswordSubmit}
          >
            <div>
              <label>Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter current password"
                required
              />
            </div>

            <div>
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={passwords.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
                required
              />
            </div>

            <div>
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwords.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                required
              />
            </div>

            <button type="submit">Update Password</button>
          </form>
        </section>

        {/* ACCOUNT SETTINGS */}

        <section className="customer-settings-card customer-account-danger">
          <div className="customer-settings-section-heading">
            <h2>Account Management</h2>
            <p>Manage the status of your TaskService account.</p>
          </div>

          <div className="customer-settings-option">
            <div>
              <h3>Deactivate Account</h3>
              <p>
                Request to deactivate your account. You may lose access to
                your account until it is reactivated.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAccountDeactivation}
            >
              Deactivate
            </button>
          </div>
        </section>

        <footer className="customer-settings-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default CustomerSettings;