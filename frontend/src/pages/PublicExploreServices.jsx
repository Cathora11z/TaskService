
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./PublicExploreServices.css";

function PublicExploreServices() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(
    () => searchParams.get("service") || ""
  );

  const [location, setLocation] = useState(
    () => searchParams.get("location") || ""
  );

  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  // READ HOMEPAGE SEARCH PARAMETERS
  useEffect(() => {
    setSearchTerm(searchParams.get("service") || "");
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  // FETCH SERVICES FROM BACKEND
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/services`
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve available services.");
        }

        const data = await response.json();
        setServices(Array.isArray(data) ? data : []);

      } catch (err) {
        console.error("Public services error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // NORMALIZE SEARCH TEXT
  const normalizeText = (value) => {
    return (value || "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/\bservices?\b/g, "")
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  // FILTER SERVICES
  const filteredServices = services.filter((service) => {
    const serviceName = normalizeText(service.service_name);
    const providerName = normalizeText(service.provider_name);
    const category = normalizeText(service.category_name);
    const description = normalizeText(service.description);

    const search = normalizeText(searchTerm);
    const selectedLocation = normalizeText(location);

    const serviceLocation = normalizeText([
      service.location || "",
      service.city || "",
      service.state || "",
    ].join(" "));

    const matchesSearch =
      !search ||
      serviceName.includes(search) ||
      providerName.includes(search) ||
      category.includes(search) ||
      description.includes(search);

    const matchesLocation =
      !selectedLocation ||
      serviceLocation.includes(selectedLocation);

    const matchesCategory =
      selectedCategory === "All Services" ||
      category === normalizeText(selectedCategory);

    return matchesSearch && matchesLocation && matchesCategory;
  });

  // SEARCH BUTTON
  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (searchTerm.trim()) {
      params.set("service", searchTerm.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/explore-services?${params.toString()}`);
  };

  // VIEW PROVIDER
  const handleViewProvider = (providerId) => {
    if (!providerId) {
      alert("Provider profile is not available yet.");
      return;
    }

    navigate(`/provider/${providerId}`);
  };

  // CLEAR FILTERS
  const clearFilters = () => {
    setSearchTerm("");
    setLocation("");
    setSelectedCategory("All Services");
    navigate("/explore-services");
  };

  return (
    <div className="public-explore-page">

      {/* NAVIGATION */}
      <header className="public-explore-navbar">

        <a href="/" className="public-explore-logo">
          Task<span>Service</span>
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="/explore-services" className="active">
            Explore Services
          </a>
          <a href="/#about">About Us</a>
          <a href="/#provider">Become a Provider</a>
        </nav>

        <div className="public-explore-actions">
          <a href="/login">Login</a>
          <a href="/register" className="public-explore-register">
            Get Started
          </a>
        </div>

      </header>

      {/* PAGE INTRODUCTION */}
      <section className="public-explore-hero">
        <span>DISCOVER LOCAL PROFESSIONALS</span>

        <h1>
          Explore Services <span>Near You</span>
        </h1>

        <p>
          Find trusted professionals for your home and everyday needs.
          Explore available services and choose the right provider.
        </p>
      </section>

      {/* SEARCH */}
      <section className="public-explore-content">

        <form
          className="public-explore-search"
          onSubmit={handleSearch}
        >

          <div className="public-explore-search-field">
            <label>What service do you need?</label>
            <input
              type="text"
              placeholder="Search for a service..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="public-explore-search-field">
            <label>Where do you need it?</label>
            <input
              type="text"
              placeholder="Enter your location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />
          </div>

          <button type="submit">
            Search Services →
          </button>

        </form>

        {/* CATEGORIES */}
        <section className="public-explore-categories">

          <h2>Browse Service Categories</h2>

          <p>Choose a category to find the service you need.</p>

          <div className="public-explore-category-list">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category ? "active" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

        </section>

        {/* SERVICE RESULTS */}
        <section className="public-explore-results">

          <div className="public-explore-results-heading">
            <div>
              <h2>Available Services</h2>
              <p>Discover professionals offering local services.</p>
            </div>

            <span>
              {loading ? "Loading..." : `${filteredServices.length} results`}
            </span>
          </div>

          {loading ? (

            <div className="public-explore-empty">
              Loading available services...
            </div>

          ) : error ? (

            <div className="public-explore-empty">
              <h3>Unable to load services</h3>
              <p>{error}</p>
            </div>

          ) : filteredServices.length > 0 ? (

            <div className="public-explore-grid">

              {filteredServices.map((service) => (
                <article
                  className="public-explore-card"
                  key={service.id}
                >

                  <div className="public-explore-card-image">
                    <img
                      src={`https://i.pravatar.cc/300?u=${service.provider_id}`}
                      alt={service.provider_name || "Service provider"}
                    />
                  </div>

                  <div className="public-explore-card-details">

                    <span className="public-explore-card-category">
                      {service.category_name}
                    </span>

                    <h3>{service.service_name}</h3>

                    <p>
                      Provider: {service.provider_name || "Service professional"}
                    </p>

                    <p className="public-explore-card-location">
                      📍 {[
                        service.location,
                        service.city,
                        service.state,
                      ].filter(Boolean).join(", ") || "Location not provided"}
                    </p>

                    <p className="public-explore-description">
                      {service.description}
                    </p>

                    {service.price != null && (
                      <h3 className="public-explore-price">
                        ₦{Number(service.price).toLocaleString("en-NG")}
                      </h3>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        handleViewProvider(service.provider_id)
                      }
                    >
                      View Provider →
                    </button>

                  </div>

                </article>
              ))}

            </div>

          ) : (

            <div className="public-explore-empty">
              <h3>No services found</h3>
              <p>Try another service or location.</p>

              <button type="button" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>

          )}

        </section>

      </section>

      {/* FOOTER */}
      <footer className="public-explore-footer">
        © 2026 TaskService. All rights reserved.
      </footer>

    </div>
  );
}

export default PublicExploreServices;
