
import React, { useEffect, useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerProfile.css";

function CustomerProfile() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null") || {};
    } catch {
      return {};
    }
  });

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profileImage, setProfileImage] = useState(
    user.profile_image || user.profileImage || ""
  );

  const [formData, setFormData] = useState({
    full_name: user.full_name || "",
    email: user.email || "",
    phone: user.phone || "",
    address: user.address || "",
    city: user.city || "",
    state: user.state || ""
  });

  const location = [
    user.address,
    user.city,
    user.state
  ].filter(Boolean).join(", ");

  const customerInitial = (
    user.full_name || "C"
  ).charAt(0).toUpperCase();

  useEffect(() => {
    const handleUserUpdate = () => {
      let updatedUser = {};

      try {
        updatedUser = JSON.parse(
          localStorage.getItem("user") || "null"
        ) || {};
      } catch {
        updatedUser = {};
      }

      setUser(updatedUser);

      setProfileImage(
        updatedUser.profile_image ||
        updatedUser.profileImage ||
        ""
      );

      setFormData({
        full_name: updatedUser.full_name || "",
        email: updatedUser.email || "",
        phone: updatedUser.phone || "",
        address: updatedUser.address || "",
        city: updatedUser.city || "",
        state: updatedUser.state || ""
      });
    };

    window.addEventListener("userUpdated", handleUserUpdate);

    return () => {
      window.removeEventListener("userUpdated", handleUserUpdate);
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = () => {
    setSuccess("");
    setError("");
    setEditing(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Please choose an image smaller than 2MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImage(reader.result);
      setError("");
      setSuccess("Photo selected. Click Save Changes to keep it.");
    };

    reader.onerror = () => {
      setError("Unable to read this image. Please try another photo.");
    };

    reader.readAsDataURL(file);
  };

  const handleCancel = () => {
    setFormData({
      full_name: user.full_name || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
      city: user.city || "",
      state: user.state || ""
    });

    setProfileImage(
      user.profile_image || user.profileImage || ""
    );

    setEditing(false);
    setError("");
    setSuccess("");
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Your login session has expired. Please log in again.");
      return;
    }

    if (!formData.full_name.trim() || !formData.email.trim()) {
      setError("Full name and email are required.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/dashboard`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            full_name: formData.full_name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            address: formData.address.trim(),
            city: formData.city.trim(),
            state: formData.state.trim()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile.");
      }

      const updatedUser = {
        ...user,
        ...data.user,
        ...formData,
        profile_image: profileImage,
        profileImage: profileImage
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUser(updatedUser);
      setProfileImage(profileImage);

      window.dispatchEvent(new Event("userUpdated"));

      setEditing(false);
      setSuccess("Your profile has been updated successfully.");

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-profile-layout">
      <CustomerSidebar />

      <main className="customer-profile-main">

        <header className="customer-profile-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage your personal information and account details.</p>
          </div>
        </header>

        <section className="customer-profile-banner">
          <div>
            <span className="customer-profile-label">
              CUSTOMER ACCOUNT
            </span>

            <h2>Your Profile Information</h2>

            <p>
              Keep your personal information accurate and up to date.
            </p>
          </div>

          <div className="customer-profile-banner-icon">✦</div>
        </section>

        <section className="customer-profile-card">

          <div className="customer-profile-card-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Your registered customer details.</p>
            </div>

            {!editing && (
              <button
                type="button"
                className="customer-profile-edit-button"
                onClick={handleEdit}
              >
                Edit Profile
              </button>
            )}
          </div>

          {error && (
            <div className="customer-profile-error">
              {error}
            </div>
          )}

          {success && (
            <div className="customer-profile-success">
              {success}
            </div>
          )}

          {/* Customer Profile Photo */}

          <div className="customer-profile-photo-section">

            <div className="customer-profile-photo">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Customer profile"
                />
              ) : (
                <span>{customerInitial}</span>
              )}
            </div>

            <div className="customer-profile-photo-details">
              <h3>Profile Photo</h3>

              <p>
                {editing
                  ? "Upload a photo for your customer profile."
                  : "Your customer profile picture."}
              </p>

              {editing && (
                <>
                  <label
                    htmlFor="customer-profile-photo-upload"
                    className="customer-profile-upload-button"
                  >
                    Upload Photo
                  </label>

                  <input
                    type="file"
                    id="customer-profile-photo-upload"
                    accept="image/*"
                    onChange={handleImageUpload}
                    hidden
                  />

                  <span className="customer-profile-photo-hint">
                    JPG, PNG or other image formats. Maximum size: 2MB.
                  </span>
                </>
              )}
            </div>

          </div>

          <div className="customer-profile-divider"></div>

          {!editing ? (
            <div className="customer-profile-information">

              <div className="customer-profile-detail">
                <span>Full Name</span>
                <strong>{user.full_name || "Not provided"}</strong>
              </div>

              <div className="customer-profile-detail">
                <span>Residential Location</span>
                <strong>{location || "Not provided"}</strong>
              </div>

              <div className="customer-profile-detail">
                <span>Account Type</span>
                <strong className="customer-account-badge">
                  Customer
                </strong>
              </div>

              <div className="customer-profile-detail">
                <span>Email Address</span>
                <strong>{user.email || "Not provided"}</strong>
              </div>

              <div className="customer-profile-detail">
                <span>Phone Number</span>
                <strong>{user.phone || "Not provided"}</strong>
              </div>

            </div>
          ) : (
            <form
              className="customer-profile-form"
              onSubmit={handleSave}
            >

              <div className="customer-profile-form-grid">

                <div className="customer-profile-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="customer-profile-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="customer-profile-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="customer-profile-field">
                  <label>Residential Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="customer-profile-field">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="customer-profile-field">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="customer-profile-form-actions">

                <button
                  type="button"
                  className="customer-profile-cancel-button"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="customer-profile-save-button"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>
          )}

        </section>

        <footer className="customer-profile-footer">
          © 2026 TaskService. Making everyday life easier.
        </footer>

      </main>
    </div>
  );
}

export default CustomerProfile;
