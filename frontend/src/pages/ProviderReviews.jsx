import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderReviews.css";

function ProviderReviews() {
  const [reviews] = useState([]);

  const ratingBreakdown = [
    { stars: 5, percentage: 0 },
    { stars: 4, percentage: 0 },
    { stars: 3, percentage: 0 },
    { stars: 2, percentage: 0 },
    { stars: 1, percentage: 0 },
  ];

  return (
    <div className="provider-reviews-layout">
      <ProviderSidebar />

      <main className="provider-reviews-main">
        <header className="provider-reviews-header">
          <div>
            <h1>Ratings & Reviews</h1>
            <p>See what customers are saying about your services.</p>
          </div>
        </header>

        <section className="provider-rating-overview">
          <div className="provider-average-rating">
            <h2>Overall Rating</h2>
            <div className="provider-rating-number">0.0</div>
            <div className="provider-rating-stars">☆☆☆☆☆</div>
            <p>Based on 0 customer reviews</p>
          </div>

          <div className="provider-rating-breakdown">
            <h2>Rating Breakdown</h2>

            {ratingBreakdown.map((rating) => (
              <div className="provider-rating-row" key={rating.stars}>
                <span>{rating.stars} ★</span>

                <div className="provider-rating-bar">
                  <div
                    className="provider-rating-fill"
                    style={{ width: `${rating.percentage}%` }}
                  ></div>
                </div>

                <span>{rating.percentage}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="provider-reviews-section">
          <div className="provider-reviews-title">
            <h2>Customer Reviews</h2>
            <span>{reviews.length} Reviews</span>
          </div>

          {reviews.length === 0 ? (
            <div className="provider-reviews-empty">
              <div className="provider-reviews-empty-icon">★</div>
              <h3>No reviews yet</h3>
              <p>
                Customer reviews will appear here after customers complete
                bookings and share their feedback.
              </p>
            </div>
          ) : (
            <div className="provider-reviews-list">
              {reviews.map((review) => (
                <article className="provider-review-card" key={review.id}>
                  <div className="provider-review-top">
                    <div>
                      <h3>{review.customerName}</h3>
                      <p>{review.serviceName}</p>
                    </div>

                    <span>{review.date}</span>
                  </div>

                  <div className="provider-review-stars">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>

                  <p className="provider-review-comment">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="provider-reviews-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default ProviderReviews;