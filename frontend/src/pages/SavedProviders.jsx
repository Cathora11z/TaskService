import React, { useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./SavedProviders.css";

function SavedProviders() {
  const [savedProviders, setSavedProviders] = useState([
    {
      id: 1,
      name: "Grace Okafor",
      category: "Cleaning Services",
      location: "Independence Layout, Enugu",
      rating: 4.9,
      reviews: 28,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
    },
    {
      id: 2,
      name: "David Eze",
      category: "Plumbing Services",
      location: "New Haven, Enugu",
      rating: 4.8,
      reviews: 19,
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400",
    },
    {
      id: 3,
      name: "Amaka Nwosu",
      category: "Hair & Beauty",
      location: "GRA, Enugu",
      rating: 4.7,
      reviews: 35,
      image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400",
    },
  ]);

  const removeProvider = (id) => {
    setSavedProviders((currentProviders) =>
      currentProviders.filter((provider) => provider.id !== id)
    );
  };

  return (
    <div className="saved-providers-layout">
      <CustomerSidebar />

      <main className="saved-providers-main">
        <header className="saved-providers-header">
          <div>
            <h1>Saved Providers</h1>
            <p>Keep track of service providers you would like to book.</p>
          </div>

          <span className="saved-providers-count">
            {savedProviders.length} Saved
          </span>
        </header>

        <section className="saved-providers-content">
          {savedProviders.length > 0 ? (
            <div className="saved-providers-grid">
              {savedProviders.map((provider) => (
                <article className="saved-provider-card" key={provider.id}>
                  <div className="saved-provider-image">
                    <img src={provider.image} alt={provider.name} />
                    <span className="saved-provider-heart">♥</span>
                  </div>

                  <div className="saved-provider-details">
                    <h2>{provider.name}</h2>
                    <p className="saved-provider-category">
                      {provider.category}
                    </p>

                    <p className="saved-provider-location">
                      📍 {provider.location}
                    </p>

                    <div className="saved-provider-rating">
                      <span>★ {provider.rating}</span>
                      <small>({provider.reviews} reviews)</small>
                    </div>

                    <div className="saved-provider-actions">
                      <button type="button" className="saved-provider-view">
                        View Profile
                      </button>

                      <button
                        type="button"
                        className="saved-provider-remove"
                        onClick={() => removeProvider(provider.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="saved-providers-empty">
              <div className="saved-providers-empty-icon">♡</div>
              <h2>No Saved Providers Yet</h2>
              <p>
                Providers you save while exploring services will appear here.
              </p>
              <a href="/">Explore Services</a>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default SavedProviders;