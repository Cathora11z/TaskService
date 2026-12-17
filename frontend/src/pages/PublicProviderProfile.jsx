
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PublicProviderProfile.css";

function PublicProviderProfile() {
  const Location = useLocation();
  const navigate = useNavigate();

  const providerId = Location.pathname.split("/")[2];

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/providers/${providerId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load provider profile.");
        }

        setProfile(data.profile);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    if (providerId) {
      fetchProfile();
    } else {
      setError("Provider ID was not found.");
      setLoading(false);
    }
  }, [providerId]);

  if (loading) {
    return (
      <div className="public-profile-message">
        Loading provider profile...
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="public-profile-message">
        <h2>Provider Profile</h2>
        <p>{error || "Provider profile not found."}</p>

        <button onClick={() => navigate("/explore-services")}>
          Back to Services
        </button>
      </div>
    );
  }

  const initials = profile.full_name
    ? profile.full_name.charAt(0).toUpperCase()
    : "P";

  return (
    <div className="public-profile-page">

      <div className="public-profile-container">

        <button
          className="public-profile-back"
          onClick={() => navigate("/explore-services")}
        >
          ← Back to Services
        </button>

        <div className="public-profile-card">

          <div className="public-profile-header">

            {profile.profile_image ? (
              <img
                src={profile.profile_image}
                alt={profile.full_name}
                className="public-profile-image"
              />
            ) : (
              <div className="public-profile-avatar">
                {initials}
              </div>
            )}

            <div className="public-profile-heading">
              <h1>{profile.full_name}</h1>

              <p className="public-profile-title">
                {profile.professional_title || "Service Professional"}
              </p>

              <span className="public-profile-category">
                {profile.category_name || "Service Provider"}
              </span>
            </div>

          </div>

          <div className="public-profile-details">

            <div className="public-profile-detail">
              <span>Location</span>
              <strong>
                {[profile.city, profile.state].filter(Boolean).join(", ") ||
                  "Not provided"}
              </strong>
            </div>

            <div className="public-profile-detail">
              <span>Experience</span>
              <strong>
                {profile.experience
                  ? `${profile.experience} years`
                  : "Not provided"}
              </strong>
            </div>

            <div className="public-profile-detail">
              <span>Service Category</span>
              <strong>
                {profile.category_name || "Not provided"}
              </strong>
            </div>

          </div>

          <div className="public-profile-bio">
            <h2>About This Professional</h2>

            <p>
              {profile.bio ||
                "This professional has not added a description yet."}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default PublicProviderProfile;
