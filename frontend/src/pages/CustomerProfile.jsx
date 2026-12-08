import React, { useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerProfile.css";

function CustomerProfile() {
  const [profileImage, setProfileImage] = useState(null);

  const [profile, setProfile] = useState({
    fullName: "Customer",
    email: "",
    phone: "",
    location: "",
    bio: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (event) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSave = (event) => {
    event.preventDefault();
    setIsEditing(false);
    alert("Your profile has been updated successfully!");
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

          {!isEditing && (
            <button onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          )}
        </header>

        <section className="customer-profile-card">
          <div className="customer-profile-banner"></div>

          <div className="customer-profile-details">
            <div className="customer-profile-picture">
              <img
                src={
                  profileImage ||
                  "https://ui-avatars.com/api/?name=Customer&background=087f82&color=fff&size=150"
                }
                alt="Customer profile"
              />
            </div>

            <div className="customer-profile-name">
              <h2>{profile.fullName}</h2>
              <p>TaskService Customer</p>
            </div>
          </div>
        </section>

        <section className="customer-profile-information">
          <div className="customer-profile-section-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Keep your personal details up to date.</p>
            </div>
          </div>

          <form onSubmit={handleSave}>
            {isEditing && (
              <>
                <label>Change Profile Picture</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </>
            )}

            <div className="customer-profile-form-grid">
              <div>
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div>
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label>Residential Location</label>
                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="e.g. Independence Layout, Enugu"
                />
              </div>
            </div>

            <div className="customer-profile-bio">
              <label>About Me</label>
              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Tell us a little about yourself..."
                rows="4"
              />
            </div>

            {isEditing && (
              <div className="customer-profile-form-actions">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="customer-profile-cancel"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="customer-profile-save"
                >
                  Save Changes
                </button>
              </div>
            )}
          </form>
        </section>

        <footer className="customer-profile-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default CustomerProfile;