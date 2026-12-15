import React, { useEffect, useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderDashboard.css";

function getSavedData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") || {};
  } catch {
    return {};
  }
}

function ProviderDashboard() {
  const [user, setUser] = useState(() => getSavedData("user"));

  const [providerProfile, setProviderProfile] = useState(() =>
    getSavedData("providerProfile")
  );

  useEffect(() => {
    const updateProfile = () => {
      setUser(getSavedData("user"));
      setProviderProfile(getSavedData("providerProfile"));
    };

    window.addEventListener("userUpdated", updateProfile);

    return () => {
      window.removeEventListener("userUpdated", updateProfile);
    };
  }, []);

  // Combine logged-in account information and professional information.
  const provider = {
    ...user,
    ...providerProfile,
  };

  // Provider's actual name.
  const providerName =
    provider.full_name ||
    provider.fullName ||
    "";

  const initial =
    providerName.trim().charAt(0).toUpperCase() || "P";

  // Provider's uploaded profile photo.
  const profileImage =
    provider.profile_image ||
    provider.profileImage ||
    provider.profile_picture ||
    provider.image_url ||
    provider.avatar ||
    provider.photo ||
    "";

  // Professional information.
  const location =
    provider.location ||
    provider.address ||
    "";

  const biography =
    provider.bio ||
    provider.biography ||
    "";

  const category =
    provider.category ||
    provider.service_category ||
    "";

  const professionalTitle =
    provider.title ||
    provider.professional_title ||
    "";

  // Customer reviews, when available.
  const reviews = Array.isArray(provider.reviews)
    ? provider.reviews
    : [];

  // Calculate rating from actual reviews if no saved average exists.
  const totalReviews = reviews.length;

  const calculatedRating =
    totalReviews > 0
      ? reviews.reduce(
          (total, review) =>
            total + Number(review.rating || 0),
          0
        ) / totalReviews
      : 0;

  const averageRating = Number(
    provider.average_rating ||
    provider.averageRating ||
    provider.rating ||
    calculatedRating
  );

  return (
    <div className="provider-dashboard">

      <ProviderSidebar />

      <main className="provider-main">

        {/* TOP BAR */}

        <header className="provider-topbar">

          <div>
            <h1>Provider Dashboard</h1>

            <p>
              Manage your professional account and services.
            </p>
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

            <h2>
              {providerName
                ? `Welcome back, ${providerName}!`
                : "Welcome back!"}
            </h2>

            <p>
              Manage your professional account, showcase
              your work and connect with customers.
            </p>
          </div>

          <div className="provider-welcome-icon">
            ✦
          </div>

        </section>

        {/* PROFESSIONAL PROFILE CARD */}

        <section className="provider-profile-section">

          <div className="provider-profile-card">

            {/* PROFILE PHOTO */}

            <div className="provider-profile-picture">

              {profileImage ? (
                <img
                  src={profileImage}
                  alt={providerName || "Provider"}
                />
              ) : (
                <div className="provider-placeholder">
                  {initial}
                </div>
              )}

            </div>

            {/* PROFESSIONAL DETAILS */}

            <div className="provider-profile-info">

              <span className="provider-account-label">
                SERVICE PROVIDER
              </span>

              <h2>
                {providerName || "Complete your profile"}
              </h2>

              {professionalTitle && (
                <h3 className="provider-professional-title">
                  {professionalTitle}
                </h3>
              )}

              {category && (
                <span className="provider-category">
                  {category}
                </span>
              )}

              <p className="provider-location">
                📍 {location || "Location not added yet"}
              </p>

              <div className="provider-bio">

                <h3>Professional Biography</h3>

                <p>
                  {biography ||
                    "Your professional biography will appear here once you add it to My Profile."}
                </p>

              </div>

            </div>

          </div>

          {/* CUSTOMER RATING */}

          <div className="provider-rating-card">

            <span>YOUR CUSTOMER RATING</span>

            <h2>
              ⭐ {averageRating.toFixed(1)} / 5
            </h2>

            <p>
              {totalReviews === 1
                ? "1 Customer Review"
                : `${totalReviews} Customer Reviews`}
            </p>

            <div className="provider-rating-stars">
              {"★".repeat(
                Math.min(5, Math.max(0, Math.round(averageRating)))
              )}
              {"☆".repeat(
                5 - Math.min(5, Math.max(0, Math.round(averageRating)))
              )}
            </div>

          </div>

        </section>

        {/* CUSTOMER WRITTEN REVIEWS */}

        <section className="provider-section">

          <div className="provider-section-heading">

            <h2>Customer Reviews</h2>

            <p>
              See what customers are saying about your services.
            </p>

          </div>

          {reviews.length > 0 ? (

            <div className="provider-reviews-list">

              {reviews.map((review, index) => (

                <article
                  className="provider-review-card"
                  key={review.id || index}
                >

                  <div className="provider-review-top">

                    <h3>
                      {review.customer_name ||
                        review.customerName ||
                        "Customer"}
                    </h3>

                    <span className="provider-review-rating">
                      {"★".repeat(
                        Math.min(
                          5,
                          Math.max(0, Number(review.rating) || 0)
                        )
                      )}
                    </span>

                  </div>

                  <p className="provider-review-comment">
                    {review.comment ||
                      review.review ||
                      review.message ||
                      ""}
                  </p>

                  {review.created_at && (
                    <small>
                      {new Date(
                        review.created_at
                      ).toLocaleDateString()}
                    </small>
                  )}

                </article>

              ))}

            </div>

          ) : (

            <div className="provider-reviews-empty">

              <span>⭐</span>

              <h3>No customer reviews yet</h3>

              <p>
                When customers complete bookings and leave
                feedback about your services, their written
                reviews will appear here.
              </p>

            </div>

          )}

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