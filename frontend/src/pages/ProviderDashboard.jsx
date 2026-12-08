import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderDashboard.css";

function ProviderDashboard() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const [savedProfile, setSavedProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    title: "",
    category: "",
    experience: "",
    location: "",
    bio: "",
    skills: "",
  });

  const [formData, setFormData] = useState(savedProfile);

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Upload profile picture
  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);
    }
  };

  // Save profile information
  const handleSave = (event) => {
    event.preventDefault();

    setSavedProfile(formData);
    setIsEditing(false);

    alert("Your profile has been updated successfully!");
  };

  // Cancel editing
  const handleCancel = () => {
    setFormData(savedProfile);
    setIsEditing(false);
  };

  // Open profile editor
  const openEditor = () => {
    setFormData(savedProfile);
    setIsEditing(true);
  };

  return (
    <div className="provider-dashboard">

      <ProviderSidebar />

      <main className="provider-main">

        {/* TOP BAR */}

        <header className="provider-topbar">
          <div>
            <h1>Provider Dashboard</h1>
            <p>Manage your professional account and services.</p>
          </div>

          <div className="provider-top-user">
            <span>🔔</span>
            <p>My Account</p>
          </div>
        </header>

        {/* WELCOME SECTION */}

        <section className="provider-welcome">
          <div>
            <span>WELCOME BACK!</span>

            <h2>Grow your business with TaskService.</h2>

            <p>
              Manage your profile, showcase your work and
              build trust with customers.
            </p>
          </div>

          <div className="provider-welcome-icon">
            ✦
          </div>
        </section>

        {/* PROFESSIONAL PROFILE */}

        <section className="provider-profile-section">

          <div className="provider-profile-card">

            <div className="provider-profile-picture">

              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Provider profile"
                />
              ) : (
                <div className="provider-placeholder">
                  {savedProfile.fullName
                    ? savedProfile.fullName.charAt(0).toUpperCase()
                    : "P"}
                </div>
              )}

              <label htmlFor="provider-image-upload">
                📷 Change Photo
              </label>

              <input
                type="file"
                id="provider-image-upload"
                accept="image/*"
                onChange={handleImageUpload}
                hidden
              />

            </div>

            <div className="provider-profile-info">

              <span className="provider-account-label">
                SERVICE PROVIDER
              </span>

              <h2>
                {savedProfile.fullName || "Your Professional Name"}
              </h2>

              <p className="provider-location">
                📍 {savedProfile.location || "Add your location"}
              </p>

              <p className="provider-bio">
                {savedProfile.bio ||
                  "Your professional biography will appear here once you add it."}
              </p>

              <button
                type="button"
                className="provider-edit-button"
                onClick={openEditor}
              >
                ✎ Edit Profile
              </button>

            </div>

          </div>

          {/* CUSTOMER RATING */}

          <div className="provider-rating-card">

            <span>YOUR CUSTOMER RATING</span>

            <h2>⭐ 0.0 / 5</h2>

            <p>No reviews yet</p>

            <div className="provider-rating-stars">
              ☆ ☆ ☆ ☆ ☆
            </div>

          </div>

        </section>

        {/* PROFILE EDITOR */}

        {isEditing && (

          <section className="provider-editor">

            <div className="provider-editor-heading">

              <span>ACCOUNT MANAGEMENT</span>

              <h2>Edit Your Professional Profile</h2>

              <p>
                Update your personal information and professional
                details whenever you need to.
              </p>

            </div>

            <form onSubmit={handleSave}>

              {/* PERSONAL INFORMATION */}

              <div className="provider-form-section">

                <h3>Personal Information</h3>

                <p>
                  Your name and contact information.
                </p>

                <div className="provider-form-grid">

                  <div className="provider-form-group">
                    <label>Full Name</label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="provider-form-group">
                    <label>Email Address</label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="provider-form-group">
                    <label>Phone Number</label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div className="provider-form-group">
                    <label>Location</label>

                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, State"
                      required
                    />
                  </div>

                </div>

              </div>

              {/* PROFESSIONAL INFORMATION */}

              <div className="provider-form-section">

                <h3>Professional Information</h3>

                <p>
                  Tell customers about your profession and experience.
                </p>

                <div className="provider-form-grid">

                  <div className="provider-form-group">
                    <label>Professional Title</label>

                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. Professional Cleaner"
                    />
                  </div>

                  <div className="provider-form-group">
                    <label>Service Category</label>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="">Select a category</option>
                      <option value="Cleaning">Cleaning</option>
                      <option value="Hair & Beauty">Hair & Beauty</option>
                      <option value="Driving">Driving</option>
                      <option value="Catering">Chefs & Catering</option>
                      <option value="Painting">Painting & Decoration</option>
                      <option value="Childcare">Childcare</option>
                      <option value="Laundry">Laundry</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Electrical">Electrical Services</option>
                      <option value="Carpentry">Carpentry</option>
                      <option value="Handyman">Handyman</option>
                      <option value="Security">Security Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="provider-form-group">
                    <label>Years of Experience</label>

                    <input
                      type="number"
                      name="experience"
                      min="0"
                      value={formData.experience}
                      onChange={handleChange}
                      placeholder="e.g. 4"
                    />
                  </div>

                  <div className="provider-form-group provider-full-width">
                    <label>Professional Skills</label>

                    <textarea
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      placeholder="List your professional skills and specialities..."
                      rows="4"
                    />
                  </div>

                </div>

              </div>

              {/* PROFESSIONAL BIOGRAPHY */}

              <div className="provider-form-section">

                <h3>About Me</h3>

                <p>
                  Introduce yourself to customers. Describe your
                  experience, skills and the quality of your work.
                </p>

                <div className="provider-form-group provider-full-width">

                  <label>Professional Biography</label>

                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Write about yourself, your professional background, experience, skills and the services you provide..."
                    rows="7"
                  />

                  <small>
                    Write a clear and professional introduction
                    that helps customers understand your services.
                  </small>

                </div>

              </div>

              {/* FORM ACTIONS */}

              <div className="provider-form-actions">

                <button
                  type="button"
                  className="provider-cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="provider-save-button"
                >
                  Save Changes
                </button>

              </div>

            </form>

          </section>

        )}

        {/* DASHBOARD STATISTICS */}

        <section className="provider-stats">

          <div className="provider-stat-card">
            <span>Completed Jobs</span>
            <h2>0</h2>
            <p>Successfully completed</p>
          </div>

          <div className="provider-stat-card">
            <span>Total Reviews</span>
            <h2>0</h2>
            <p>Customer feedback</p>
          </div>

          <div className="provider-stat-card">
            <span>Active Bookings</span>
            <h2>0</h2>
            <p>Current appointments</p>
          </div>

        </section>

        {/* PROFESSIONAL BIO DISPLAY */}

        <section className="provider-section">

          <div className="provider-section-heading">
            <h2>My Professional Bio</h2>
            <p>
              Your professional introduction and experience.
            </p>
          </div>

          <div className="provider-bio-card">

            <p>
              {savedProfile.bio ||
                "Your professional biography will appear here after you complete your profile."}
            </p>

          </div>

        </section>

        {/* PROFESSIONAL SKILLS DISPLAY */}

        <section className="provider-section">

          <div className="provider-section-heading">
            <h2>My Professional Skills</h2>
            <p>Your areas of expertise and specialities.</p>
          </div>

          <div className="provider-bio-card">
            <p>
              {savedProfile.skills ||
                "Your professional skills will appear here after you complete your profile."}
            </p>
          </div>

        </section>

        {/* CUSTOMER REVIEWS */}

        <section className="provider-section">

          <div className="provider-section-heading">
            <h2>Customer Reviews</h2>
            <p>Feedback from customers who have booked your services.</p>
          </div>

          <div className="provider-reviews-empty">

            <span>⭐</span>

            <h3>Your reviews will appear here.</h3>

            <p>
              Customers who complete bookings with you will be
              able to rate your service and leave feedback.
            </p>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="provider-footer">
          <p>
            © 2026 TaskService. Making everyday life easier.
          </p>
        </footer>

      </main>

    </div>
  );
}

export default ProviderDashboard;