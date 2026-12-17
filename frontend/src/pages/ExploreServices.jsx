

import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CustomerSidebar from "../components/CustomerSidebar";
import "./ExploreServices.css";

function ExploreServices() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // GET SEARCH DETAILS FROM HOMEPAGE URL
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

  // UPDATE SEARCH WHEN HOMEPAGE QUERY PARAMETERS CHANGE
  useEffect(() => {
    setSearchTerm(searchParams.get("service") || "");
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  // NORMALIZE CATEGORY AND SEARCH TEXT
  const normalizeText = (value) => {
    return (value || "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/\bservices?\b/g, "")
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  // FETCH AVAILABLE SERVICES FROM BACKEND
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
        console.error("Services error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // SEARCH AND FILTER SERVICES
  const filteredServices = services.filter((service) => {
    const serviceName = normalizeText(service.service_name);
    const providerName = normalizeText(service.provider_name);
    const category = normalizeText(service.category_name);
    const description = normalizeText(service.description);

    const search = normalizeText(searchTerm);
    const selectedLocation = normalizeText(location);

    const serviceLocation = normalizeText(
      [
        service.location || "",
        service.city || "",
        service.state || "",
      ].join(" ")
    );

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
  const handleSearch = () => {
    setSearchTerm(searchTerm.trim());
    setLocation(location.trim());
  };

  // VIEW PUBLIC PROVIDER PROFILE
  const handleViewProvider = (providerId) => {
    if (!providerId) {
      alert("Provider profile is not available for this service yet.");
      return;
    }

    navigate(`/provider/${providerId}`);
  };

  // CLEAR ALL FILTERS
  const clearFilters = () => {
    setSearchTerm("");
    setLocation("");
    setSelectedCategory("All Services");
    navigate("/explore-services");
  };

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

        {/* SEARCH SECTION */}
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
            onClick={handleSearch}
          >
            Search
          </button>

        </section>

        {/* CATEGORY SECTION */}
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

        {/* AVAILABLE SERVICES */}
        <section className="explore-providers-section">

          <div className="explore-section-heading">
            <div>
              <h2>Available Service Providers</h2>
              <p>
                Browse professionals offering services in your selected area.
              </p>
            </div>

            <span className="explore-results-count">
              {loading ? "Loading..." : `${filteredServices.length} results`}
            </span>
          </div>

          {loading ? (

            <div className="explore-no-results">
              <h3>Loading services...</h3>
              <p>Please wait while we retrieve available services.</p>
            </div>

          ) : error ? (

            <div className="explore-no-results">
              <h3>Unable to load services</h3>
              <p>{error}</p>
            </div>

          ) : filteredServices.length > 0 ? (

            <div className="explore-providers-grid">

              {filteredServices.map((service) => (
                <article
                  className="explore-provider-card"
                  key={service.id}
                >

                  <div className="explore-provider-image">
                    <img
                      src={`https://i.pravatar.cc/300?u=${service.provider_id}`}
                      alt={service.provider_name || "Service provider"}
                    />
                  </div>

                  <div className="explore-provider-details">

                    <span className="explore-provider-category">
                      {service.category_name}
                    </span>

                    <h3>{service.service_name}</h3>

                    <p>
                      Provider: {service.provider_name}
                    </p>

                    <p className="explore-provider-location">
                      📍 {[
                        service.location,
                        service.city,
                        service.state
                      ].filter(Boolean).join(", ")}
                    </p>

                    <p>
                      {service.description}
                    </p>

                    {service.price != null && (
                      <h3>
                        ₦{Number(service.price).toLocaleString("en-NG")}
                      </h3>
                    )}

                    <button
                      type="button"
                      className="explore-provider-button"
                      onClick={() =>
                        handleViewProvider(service.provider_id)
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
              <h3>No services found</h3>

              <p>
                Try another service category or location.
              </p>

              <button
                type="button"
                onClick={clearFilters}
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
