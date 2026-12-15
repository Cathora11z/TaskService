import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderProfile.css";

function getSavedData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function ProviderProfile() {
  const savedUser = getSavedData("user") || {};
  const savedProfile = getSavedData("providerProfile") || {};

  const [profile, setProfile] = useState({
    fullName:
      savedProfile.fullName ||
      savedProfile.full_name ||
      savedUser.full_name ||
      "",
    email: savedProfile.email || savedUser.email || "",
    phone: savedProfile.phone || savedUser.phone || "",
    location:
      savedProfile.location ||
      savedProfile.address ||
      savedUser.address ||
      "",
    title:
      savedProfile.title ||
      savedProfile.professional_title ||
      "",
    category:
      savedProfile.category ||
      savedProfile.service_category ||
      "",
    experience: savedProfile.experience || "",
    bio: savedProfile.bio || savedProfile.biography || "",
    profileImage:
      savedProfile.profileImage ||
      savedProfile.profile_image ||
      savedProfile.profile_picture ||
      savedProfile.image_url ||
      ""
  });

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const initial = profile.fullName
    ? profile.fullName.charAt(0).toUpperCase()
    : "P";

  function handleChange(e) {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Please choose an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((previous) => ({
        ...previous,
        profileImage: reader.result
      }));

      setMessage("");
    };

    reader.readAsDataURL(file);
  }

  function handleSave() {
    try {
      const updatedProfile = {
        ...profile,
        full_name: profile.fullName,
        profile_image: profile.profileImage
      };

      localStorage.setItem(
        "providerProfile",
        JSON.stringify(updatedProfile)
      );

      window.dispatchEvent(new Event("userUpdated"));

      setEditing(false);
      setMessage("Your profile has been saved successfully.");
    } catch (error) {
      setMessage(
        "Unable to save your profile. Your photo may be too large."
      );
    }
  }

  function handleCancel() {
    const latestProfile = getSavedData("providerProfile") || {};

    setProfile({
      fullName:
        latestProfile.fullName ||
        latestProfile.full_name ||
        savedUser.full_name ||
        "",
      email: latestProfile.email || savedUser.email || "",
      phone: latestProfile.phone || savedUser.phone || "",
      location:
        latestProfile.location ||
        latestProfile.address ||
        savedUser.address ||
        "",
      title:
        latestProfile.title ||
        latestProfile.professional_title ||
        "",
      category:
        latestProfile.category ||
        latestProfile.service_category ||
        "",
      experience: latestProfile.experience || "",
      bio: latestProfile.bio || latestProfile.biography || "",
      profileImage:
        latestProfile.profileImage ||
        latestProfile.profile_image ||
        latestProfile.profile_picture ||
        latestProfile.image_url ||
        ""
    });

    setEditing(false);
    setMessage("");
  }

  return (
    <div className="provider-profile-layout">

      <ProviderSidebar />

      <main className="provider-profile-main">

        <div className="provider-profile-header">
          <div>
            <span className="provider-profile-label">
              PROFESSIONAL ACCOUNT
            </span>

            <h1>My Profile</h1>

            <p>
              Manage your personal and professional information.
            </p>
          </div>

          {!editing && (
            <button
              className="provider-edit-button"
              onClick={() => {
                setEditing(true);
                setMessage("");
              }}
            >
              ✎ Edit Profile
            </button>
          )}
        </div>

        {message && (
          <div className="provider-profile-message">
            {message}
          </div>
        )}

        <section className="provider-profile-card">

          <div className="provider-profile-card-heading">
            <h2>Profile Information</h2>
            <p>
              Your profile helps customers know more about you.
            </p>
          </div>

          <div className="provider-profile-photo-section">

            <div className="provider-profile-photo">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={profile.fullName}
                />
              ) : (
                <span>{initial}</span>
              )}
            </div>

            <div className="provider-photo-details">
              <h3>Profile Photo</h3>

              <p>
                Add a professional photo so customers can recognise you.
              </p>

              {editing && (
                <label
                  htmlFor="provider-photo-upload"
                  className="provider-upload-button"
                >
                  Upload Photo
                </label>
              )}

              <input
                type="file"
                id="provider-photo-upload"
                accept="image/*"
                onChange={handleImageUpload}
                hidden
                disabled={!editing}
              />
            </div>

          </div>

          <div className="provider-profile-divider"></div>

          <div className="provider-profile-form">

            <div className="provider-form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your full name"
              />
            </div>

            <div className="provider-form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your email address"
              />
            </div>

            <div className="provider-form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="provider-form-group">
              <label>Location</label>

              <input
                type="text"
                name="location"
                value={profile.location}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your location"
              />
            </div>

          </div>

        </section>

        <section className="provider-profile-card">

          <div className="provider-profile-card-heading">
            <h2>Professional Information</h2>

            <p>
              Tell customers about your services and experience.
            </p>
          </div>

          <div className="provider-profile-form">

            <div className="provider-form-group">
              <label>Professional Name / Title</label>

              <input
                type="text"
                name="title"
                value={profile.title}
                onChange={handleChange}
                disabled={!editing}
                placeholder="e.g. Professional Cleaner"
              />
            </div>

            <div className="provider-form-group">
              <label>Service Category</label>

              <select
                name="category"
                value={profile.category}
                onChange={handleChange}
                disabled={!editing}
              >
                <option value="">Select your service category</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Hair & Beauty">Hair & Beauty</option>
                <option value="Drivers">Drivers</option>
                <option value="Chefs & Catering">Chefs & Catering</option>
                <option value="Painting & Decoration">
                  Painting & Decoration
                </option>
                <option value="Nanny Services">Nanny Services</option>
                <option value="Laundry & Dry Cleaning">
                  Laundry & Dry Cleaning
                </option>
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical Services">
                  Electrical Services
                </option>
                <option value="Carpentry">Carpentry</option>
                <option value="Handyman">Handyman</option>
                <option value="Gate Man">Gate Man</option>
                <option value="FABA">FABA</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="provider-form-group">
              <label>Years of Experience</label>

              <input
                type="text"
                name="experience"
                value={profile.experience}
                onChange={handleChange}
                disabled={!editing}
                placeholder="e.g. 5 years"
              />
            </div>

            <div className="provider-form-group provider-full-width">
              <label>Professional Biography</label>

              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Describe your professional experience, skills, services and what makes your work special..."
                rows="6"
              ></textarea>
            </div>

          </div>

          {editing && (
            <div className="provider-profile-actions">

              <button
                className="provider-cancel-button"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                className="provider-save-button"
                onClick={handleSave}
              >
                Save Changes
              </button>

            </div>
          )}

        </section>

        <footer className="provider-profile-footer">
          © 2026 TaskService. All rights reserved.
        </footer>

      </main>

    </div>
  );
}

export default ProviderProfile;