import React, { useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./ExploreServices.css";

function ExploreServices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Services");

  const categories = [
    "All Services",
    "Cleaning",
    "Hair & Beauty",
    "Driving",
    "Catering",
    "Painting & Decoration",
    "Nanny Services",
    "Laundry",
    "Plumbing",
    "Electrical",
    "Carpentry",
    "Handyman",
    "Gate Man",
    "FABA",
  ];

  // Sample providers for the frontend demonstration.
  const providers = [
    {
      id: 1,
      name: "Grace Okafor",
      category: "Cleaning",
      location: "Independence Layout, Enugu",
      rating: 4.9,
      reviews: 28,
      image: "https://i.pravatar.cc/300?img=47",
    },
    {
      id: 2,
      name: "David Eze",
      category: "Plumbing",
      location: "New Haven, Enugu",
      rating: 4.8,
      reviews: 19,
      image: "https://i.pravatar.cc/300?img=12",
    },
    {
      id: 3,
      name: "Amaka Nwosu",
      category: "Hair & Beauty",
      location: "GRA, Enugu",
      rating: 4.7,
      reviews: 35,
      image: "https://i.pravatar.cc/300?img=44",
    },
    {
      id: 4,
      name: "Chinedu Okoro",
      category: "Electrical",
      location: "Independence Layout, Enugu",
      rating: 4.9,
      reviews: 16,
      image: "https://i.pravatar.cc/300?img=13",
    },
    {
      id: 5,
      name: "Ngozi Ade",
      category: "Laundry",
      location: "Trans-Ekulu, Enugu",
      rating: 4.6,
      reviews: 22,
      image: "https://i.pravatar.cc/300?img=49",
    },
    {
      id: 6,
      name: "Emeka James",
      category: "Carpentry",
      location: "New Haven, Enugu",
      rating: 4.8,
      reviews: 14,
      image: "https://i.pravatar.cc/300?img=14",
    },
    {
      id: 7,
      name: "Adaobi Peter",
      category: "Catering",
      location: "GRA, Enugu",
      rating: 4.9,
      reviews: 31,
      image: "https://i.pravatar.cc/300?img=45",
    },
    {
      id: 8,
      name: "Samuel Obi",
      category: "Driving",
      location: "Independence Layout, Enugu",
      rating: 4.7,
      reviews: 12,
      image: "https://i.pravatar.cc/300?img=15",
    },
  ];

  const filteredProviders = providers.filter((provider) => {
    const matchesSearch =
      provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = provider.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Services" ||
      provider.category === selectedCategory;

    return matchesSearch && matchesLocation && matchesCategory;
  });

  return (
    <div className="explore-services-layout">
      <CustomerSidebar />

      <main className="explore-services-main">
        <header className="explore-services-header">
          <div>
            <h1>Explore Services</h1>
            <p>
              Find trusted local professionals for your everyday needs.
            </p>
          </div>
        </header>

        <section className="explore-services-search">
          <div className="explore-search-field">
            <label>What service do you need?</label>
            <input
              type="text"
              placeholder="Search cleaners, plumbers, electricians..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="explore-search-field">
            <label>Where do you need the service?</label>
            <input
              type="text"
              placeholder="Enter city or neighbourhood"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />
          </div>

          <button
            type="button"
            className="explore-search-button"
            onClick={() => {
              setSelectedCategory("All Services");
            }}
          >
            Search
          </button>
        </section>

        <section className="explore-category-section">
          <div className="explore-section-heading">
            <div>
              <h2>Service Categories</h2>
              <p>Choose the type of service you are looking for.</p>
            </div>
          </div>

          <div className="explore-category-list">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "explore-category active"
                    : "explore-category"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="explore-providers-section">
          <div className="explore-section-heading">
            <div>
              <h2>Available Service Providers</h2>
              <p>
                Browse professionals offering services in your selected area.
              </p>
            </div>

            <span className="explore-results-count">
              {filteredProviders.length} results
            </span>
          </div>

          {filteredProviders.length > 0 ? (
            <div className="explore-providers-grid">
              {filteredProviders.map((provider) => (
                <article className="explore-provider-card" key={provider.id}>
                  <div className="explore-provider-image">
                    <img src={provider.image} alt={provider.name} />
                  </div>

                  <div className="explore-provider-details">
                    <span className="explore-provider-category">
                      {provider.category}
                    </span>

                    <h3>{provider.name}</h3>

                    <p className="explore-provider-location">
                      📍 {provider.location}
                    </p>

                    <div className="explore-provider-rating">
                      <span>★ {provider.rating}</span>
                      <small>({provider.reviews} reviews)</small>
                    </div>

                    <button
                      type="button"
                      className="explore-provider-button"
                      onClick={() =>
                        alert(
                          "Provider profiles and booking will be connected to the backend."
                        )
                      }
                    >
                      View Provider
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="explore-no-results">
              <h3>No providers found</h3>
              <p>
                Try another service category or location.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setLocation("");
                  setSelectedCategory("All Services");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        <footer className="explore-services-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default ExploreServices;